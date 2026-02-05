const express = require('express');
const Enquiry = require('../models/Enquiry');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, phone, email, tourType, travelDate, message } = req.body;
    if (!name || !phone || !tourType) {
      return res.status(400).json({ success: false, message: 'Name, phone and tour type are required.' });
    }

    const enquiry = await Enquiry.create({ name, phone, email, tourType, travelDate, message });
    return res.status(201).json({ success: true, message: 'Enquiry submitted successfully.', enquiry });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/', async (_req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(200);
  res.json({ success: true, enquiries });
});

module.exports = router;
