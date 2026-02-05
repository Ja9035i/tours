const express = require('express');
const Package = require('../models/Package');

const router = express.Router();

router.get('/', async (_req, res) => {
  const packages = await Package.find().sort({ createdAt: -1 });
  res.json({ success: true, packages });
});

router.post('/', async (req, res) => {
  try {
    const created = await Package.create(req.body);
    res.status(201).json({ success: true, package: created });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
