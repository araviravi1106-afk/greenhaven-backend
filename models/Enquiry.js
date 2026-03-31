import mongoose from 'mongoose'
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  roomType: String,
  checkIn: Date,
  guests: { type: Number, default: 1 },
  message: String,
  status: { type: String, enum: ['new','contacted','confirmed','cancelled'], default: 'new' },
}, { timestamps: true })
export default mongoose.model('Enquiry', enquirySchema)
