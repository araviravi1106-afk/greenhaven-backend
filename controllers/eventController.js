import Event from '../models/Event.js'
export const getEvents = async (req, res) => { try { res.json(await Event.find().sort({ date: 1 })) } catch (e) { res.status(500).json({ message: e.message }) } }
export const getEventById = async (req, res) => { try { const ev = await Event.findById(req.params.id); if (!ev) return res.status(404).json({ message: 'Not found' }); res.json(ev) } catch (e) { res.status(500).json({ message: e.message }) } }
export const createEvent = async (req, res) => {
  try {
    const { title, emoji, category, description, date, time, location, entryFee, highlights, status } = req.body
    const image = req.file ? req.file.path : ''
    res.status(201).json(await Event.create({ title, emoji, category, description, date, time, location, entryFee: entryFee || 0, image, highlights: highlights ? JSON.parse(highlights) : [], status: status || 'upcoming' }))
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const updateEvent = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id)
    if (!ev) return res.status(404).json({ message: 'Not found' })
    const { title, emoji, category, description, date, time, location, entryFee, highlights, status } = req.body
    if (title) ev.title = title; if (emoji) ev.emoji = emoji; if (category) ev.category = category
    if (description) ev.description = description; if (date) ev.date = date; if (time) ev.time = time
    if (location) ev.location = location; if (entryFee !== undefined) ev.entryFee = entryFee
    if (highlights) ev.highlights = JSON.parse(highlights); if (status) ev.status = status
    if (req.file) ev.image = req.file.path
    res.json(await ev.save())
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const deleteEvent = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id)
    if (!ev) return res.status(404).json({ message: 'Not found' })
    await ev.deleteOne(); res.json({ message: 'Deleted' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
