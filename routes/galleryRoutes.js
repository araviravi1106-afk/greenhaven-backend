import express from 'express'
import { getGallery, uploadImage, deleteImage } from '../controllers/galleryController.js'
import protect from '../middleware/authMiddleware.js'
import { uploadSingle } from '../middleware/uploadMiddleware.js'
const router = express.Router()
router.get('/', getGallery)
router.post('/', protect, uploadSingle, uploadImage)
router.delete('/:id', protect, deleteImage)
export default router
