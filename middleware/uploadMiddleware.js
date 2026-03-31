import { upload } from '../config/cloudinary.js'
export const uploadSingle = upload.single('image')
export const uploadMultiple = upload.array('images', 10)
