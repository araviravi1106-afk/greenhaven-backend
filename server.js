import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import galleryRoutes from './routes/galleryRoutes.js'
import enquiryRoutes from './routes/enquiryRoutes.js'
import siteSettingsRoutes from './routes/siteSettingsRoutes.js'

dotenv.config()
connectDB()

const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    /\.netlify\.app$/,
    /\.onrender\.com$/,
  ],
  credentials: true,
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

app.get('/', (req, res) => res.json({ message: 'Green Haven API is running!' }))
app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/enquiries', enquiryRoutes)
app.use('/api/site-settings', siteSettingsRoutes)

app.use((req, res) => res.status(404).json({ message: 'Route not found' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
