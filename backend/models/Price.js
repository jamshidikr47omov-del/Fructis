const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  variety: { type: String, required: true }, // e.g., 'alocha', 'oqpar'
  market: { type: String, required: true },
  price: { type: Number, required: true },
  volume: { type: Number },
  trend: { type: String, enum: ['up', 'down', 'stable'], default: 'stable' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Price', priceSchema);
