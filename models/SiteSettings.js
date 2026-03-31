import mongoose from 'mongoose'

const siteSettingsSchema = new mongoose.Schema({
  // General
  guestHouseName: { type: String, default: 'Green Haven Guest House' },
  tagline: { type: String, default: 'Your Perfect Nature Retreat' },
  description: { type: String, default: 'Experience the perfect blend of nature and comfort.' },
  logo: { type: String, default: '' },
  favicon: { type: String, default: '' },

  // Contact
  phone: { type: String, default: '+91 99999 99999' },
  whatsapp: { type: String, default: '919999999999' },
  email: { type: String, default: 'info@greenhaven.com' },
  address: { type: String, default: '123 Nature Road, Forest Hills, Tamil Nadu' },
  mapEmbedUrl: { type: String, default: '' },

  // Social
  instagram: { type: String, default: '' },
  facebook: { type: String, default: '' },
  youtube: { type: String, default: '' },

  // Hero Section
  heroTitle: { type: String, default: 'Your Perfect Nature Retreat' },
  heroSubtitle: { type: String, default: 'Escape the city noise and immerse yourself in tranquility.' },
  heroImage: { type: String, default: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80' },

  // About
  aboutTitle: { type: String, default: 'Born from a Love of Nature and Hospitality' },
  aboutDescription: { type: String, default: 'Green Haven was founded in 2018 by nature enthusiasts who dreamed of creating a space where people could escape the chaos of city life.' },
  aboutImage: { type: String, default: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80' },
  foundedYear: { type: String, default: '2018' },
  totalGuests: { type: String, default: '500+' },
  rating: { type: String, default: '4.9' },
  experience: { type: String, default: '5+' },

  // Reviews
  reviews: [{
    name: String,
    location: String,
    rating: Number,
    review: String,
    avatar: String,
    color: String,
  }],

  // SEO
  seoTitle: { type: String, default: 'Green Haven Guest House — Nature Retreat' },
  seoDescription: { type: String, default: 'Experience luxury comfort surrounded by lush greenery at Green Haven Guest House.' },
  seoKeywords: { type: String, default: 'guest house, nature retreat, eco stay, Tamil Nadu' },
  ogImage: { type: String, default: '' },
}, { timestamps: true })

const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema)
export default SiteSettings
