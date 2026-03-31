import Room from '../models/Room.js'
export const getRooms = async (req, res) => { try { res.json(await Room.find().sort({ createdAt: -1 })) } catch (e) { res.status(500).json({ message: e.message }) } }
export const getRoomById = async (req, res) => { try { const r = await Room.findById(req.params.id); if (!r) return res.status(404).json({ message: 'Not found' }); res.json(r) } catch (e) { res.status(500).json({ message: e.message }) } }
export const createRoom = async (req, res) => {
  try {
    const { name, type, price, guests, description, amenities, featured } = req.body
    const images = req.files ? req.files.map(f => f.path) : []
    res.status(201).json(await Room.create({ name, type, price, guests, description, amenities: amenities ? JSON.parse(amenities) : [], images, featured: featured === 'true' }))
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
    if (!room) return res.status(404).json({ message: 'Not found' })
    const { name, type, price, guests, description, amenities, featured, existingImages } = req.body
    const newImages = req.files ? req.files.map(f => f.path) : []
    if (name) room.name = name; if (type) room.type = type; if (price) room.price = price
    if (guests) room.guests = guests; if (description) room.description = description
    if (amenities) room.amenities = JSON.parse(amenities)
    if (featured !== undefined) room.featured = featured === 'true'
    if (existingImages !== undefined) room.images = JSON.parse(existingImages)
    if (newImages.length > 0) room.images = [...(room.images || []), ...newImages]
    res.json(await room.save())
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
    if (!room) return res.status(404).json({ message: 'Not found' })
    await room.deleteOne(); res.json({ message: 'Deleted' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
