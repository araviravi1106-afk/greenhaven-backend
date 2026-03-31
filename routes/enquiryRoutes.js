import express from 'express'
import { getEnquiries, createEnquiry, updateEnquiryStatus, deleteEnquiry } from '../controllers/enquiryController.js'
import protect from '../middleware/authMiddleware.js'
const router = express.Router()
router.get('/', protect, getEnquiries)
router.post('/', createEnquiry)
router.put('/:id', protect, updateEnquiryStatus)
router.delete('/:id', protect, deleteEnquiry)
export default router
