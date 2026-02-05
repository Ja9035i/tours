const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    price: { type: Number, default: 0 },
    duration: { type: String, required: true, trim: true },
    highlights: [{ type: String, trim: true }],
    images: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Package', packageSchema);
