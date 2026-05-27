const Price = require('../models/Price');

exports.getLatestPrices = async (req, res) => {
  try {
    const prices = await Price.find().sort({ timestamp: -1 }).limit(20);
    res.json(prices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePrice = async (req, res) => {
  try {
    const { variety, market, price, volume, trend } = req.body;
    const newPrice = new Price({ variety, market, price, volume, trend });
    await newPrice.save();
    res.status(201).json({ message: 'Narx yangilandi', newPrice });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
