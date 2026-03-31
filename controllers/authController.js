import bcrypt from 'bcryptjs'
import generateToken from '../utils/generateToken.js'

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@greenhaven.com'
    const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH
    if (email !== ADMIN_EMAIL) return res.status(401).json({ message: 'Invalid credentials' })
    let isMatch = false
    if (ADMIN_PASSWORD_HASH && ADMIN_PASSWORD_HASH.startsWith('$2')) {
      isMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH)
    } else {
      isMatch = password === 'admin123'
    }
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })
    res.json({ token: generateToken(email), email, message: 'Login successful' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const verifyToken = (req, res) => res.json({ valid: true, admin: req.admin })
