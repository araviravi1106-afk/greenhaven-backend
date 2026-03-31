import mongoose from 'mongoose'
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  emoji: { type: String, default: '🎉' },
  category: String,
  description: String,
  date: Date,
  time: String,
  location: String,
  entryFee: { type: Number, default: 0 },
  image: String,
  highlights: [String],
  status: { type: String, enum: ['upcoming','past'], default: 'upcoming' },
}, { timestamps: true })
export default mongoose.model('Event', eventSchema)
