import mongoose from 'mongoose'
const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true, enum: ['Standard','Deluxe','Suite','Family','Cottage'] },
  price: { type: Number, required: true },
  guests: { type: Number, default: 2 },
  description: { type: String, required: true },
  amenities: [String],
  images: [String],
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 0 },
}, { timestamps: true })
export default mongoose.model('Room', roomSchema)
