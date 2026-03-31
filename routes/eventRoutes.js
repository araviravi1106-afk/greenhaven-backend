import express from 'express'
import { getEvents, getEventById, createEvent, updateEvent, deleteEvent } from '../controllers/eventController.js'
import protect from '../middleware/authMiddleware.js'
import { uploadSingle } from '../middleware/uploadMiddleware.js'
const router = express.Router()
router.get('/', getEvents)
router.get('/:id', getEventById)
router.post('/', protect, uploadSingle, createEvent)
router.put('/:id', protect, uploadSingle, updateEvent)
router.delete('/:id', protect, deleteEvent)
export default router
