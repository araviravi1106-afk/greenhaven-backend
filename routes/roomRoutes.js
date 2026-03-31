import express from 'express'
import { getRooms, getRoomById, createRoom, updateRoom, deleteRoom } from '../controllers/roomController.js'
import protect from '../middleware/authMiddleware.js'
import { uploadMultiple } from '../middleware/uploadMiddleware.js'
const router = express.Router()
router.get('/', getRooms)
router.get('/:id', getRoomById)
router.post('/', protect, uploadMultiple, createRoom)
router.put('/:id', protect, uploadMultiple, updateRoom)
router.delete('/:id', protect, deleteRoom)
export default router
