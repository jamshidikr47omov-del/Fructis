const express = require('express');
const router = express.Router();
const priceController = require('../controllers/priceController');

router.get('/latest', priceController.getLatestPrices);
router.post('/update', priceController.updatePrice);

module.exports = router;
