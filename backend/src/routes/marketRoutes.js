const express = require('express');
const router = express.Router();
const { getMarketPrices, getMarketForecast } = require('../controllers/marketController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:crop', protect, getMarketPrices);
router.get('/forecast/:crop', protect, getMarketForecast);

module.exports = router;
