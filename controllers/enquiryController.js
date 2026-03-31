import Enquiry from '../models/Enquiry.js'
export const getEnquiries = async (req, res) => { try { res.json(await Enquiry.find().sort({ createdAt: -1 })) } catch (e) { res.status(500).json({ message: e.message }) } }
export const createEnquiry = async (req, res) => { try { res.status(201).json(await Enquiry.create(req.body)) } catch (e) { res.status(500).json({ message: e.message }) } }
export const updateEnquiryStatus = async (req, res) => {
  try {
    const enq = await Enquiry.findById(req.params.id)
    if (!enq) return res.status(404).json({ message: 'Not found' })
    if (req.body.status) enq.status = req.body.status
    res.json(await enq.save())
  } catch (e) { res.status(500).json({ message: e.message }) }
}
export const deleteEnquiry = async (req, res) => {
  try {
    const enq = await Enquiry.findById(req.params.id)
    if (!enq) return res.status(404).json({ message: 'Not found' })
    await enq.deleteOne(); res.json({ message: 'Deleted' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
