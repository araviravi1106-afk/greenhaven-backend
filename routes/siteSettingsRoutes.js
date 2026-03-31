import express from 'express'
import { getSettings, updateSettings } from '../controllers/siteSettingsController.js'
import protect from '../middleware/authMiddleware.js'
import multer from 'multer'
import { CloudinaryStorage } from 'multer-storage-cloudinary'
import cloudinary from '../config/cloudinary.js'
import dotenv from 'dotenv'
dotenv.config()

const storage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'greenhaven/settings', allowed_formats: ['jpg','jpeg','png','webp'], transformation: [{ quality: 'auto' }] },
})
const uploadFields = multer({ storage }).fields([
  { name: 'heroImage', maxCount: 1 },
  { name: 'aboutImage', maxCount: 1 },
  { name: 'logo', maxCount: 1 },
  { name: 'ogImage', maxCount: 1 },
])

const router = express.Router()
router.get('/', getSettings)
router.put('/', protect, uploadFields, updateSettings)
export default router
