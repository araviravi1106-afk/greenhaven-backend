import Gallery from '../models/Gallery.js'
import cloudinary from '../config/cloudinary.js'
export const getGallery = async (req, res) => { try { res.json(await Gallery.find().sort({ createdAt: -1 })) } catch (e) { res.status(500).json({ message: e.message }) } }
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image' })
    res.status(201).json(await Gallery.create({ url: req.file.path, publicId: req.file.filename, category: req.body.category || 'Property', alt: req.body.alt || 'Green Haven' }))
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const deleteImage = async (req, res) => {
  try {
    const img = await Gallery.findById(req.params.id)
    if (!img) return res.status(404).json({ message: 'Not found' })
    try { await cloudinary.uploader.destroy(img.publicId) } catch (e) { console.log('Cloudinary delete:', e.message) }
    await img.deleteOne(); res.json({ message: 'Deleted' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
