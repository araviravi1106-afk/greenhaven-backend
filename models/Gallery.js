import mongoose from 'mongoose'
const gallerySchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String, required: true },
  category: { type: String, default: 'Property' },
  alt: { type: String, default: 'Green Haven' },
}, { timestamps: true })
export default mongoose.model('Gallery', gallerySchema)
