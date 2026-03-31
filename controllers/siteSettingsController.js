import SiteSettings from '../models/SiteSettings.js'
import cloudinary from '../config/cloudinary.js'

export const getSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne()
    if (!settings) {
      settings = await SiteSettings.create({
        reviews: [
          { name: 'Priya Sharma', location: 'Chennai', rating: 5, review: 'Absolutely breathtaking! Staff was incredibly warm. Will definitely come back!', avatar: 'PS', color: 'bg-green-500' },
          { name: 'Rahul Mehta', location: 'Bangalore', rating: 5, review: 'Perfect weekend getaway. Rooms are spotless, food delicious. Best guest house ever!', avatar: 'RM', color: 'bg-blue-500' },
          { name: 'Anjali Nair', location: 'Coimbatore', rating: 5, review: 'Family trip was amazing. Kids loved the nature walks. Highly recommend!', avatar: 'AN', color: 'bg-purple-500' },
          { name: 'Karthik Rajan', location: 'Madurai', rating: 5, review: 'Campfire night was magical. Great ambiance. Amazing place!', avatar: 'KR', color: 'bg-orange-500' },
        ]
      })
    }
    res.json(settings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updateSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne()
    if (!settings) settings = await SiteSettings.create({})
    const fields = ['guestHouseName','tagline','description','phone','whatsapp','email','address','mapEmbedUrl','instagram','facebook','youtube','heroTitle','heroSubtitle','aboutTitle','aboutDescription','foundedYear','totalGuests','rating','experience','seoTitle','seoDescription','seoKeywords']
    fields.forEach((f) => { if (req.body[f] !== undefined) settings[f] = req.body[f] })
    if (req.body.reviews) settings.reviews = JSON.parse(req.body.reviews)
    if (req.files?.heroImage?.[0]) settings.heroImage = req.files.heroImage[0].path
    if (req.files?.aboutImage?.[0]) settings.aboutImage = req.files.aboutImage[0].path
    if (req.files?.logo?.[0]) settings.logo = req.files.logo[0].path
    if (req.files?.ogImage?.[0]) settings.ogImage = req.files.ogImage[0].path
    const updated = await settings.save()
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
