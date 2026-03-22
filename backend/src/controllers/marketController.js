const MarketPrice = require('../models/MarketPrice');
const axios = require('axios');

// @desc    Get prices for a crop
// @route   GET /api/market/:crop
// @access  Private
const getMarketPrices = async (req, res) => {
    try {
        const { district } = req.query; // optional filter
        const query = { crop: req.params.crop };
        if (district) query.district = district;

        // Fetch recent prices
        const prices = await MarketPrice.find(query).sort({ date: -1 }).limit(20);
        res.status(200).json({ success: true, data: prices });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get 30 day price forecast for a crop
// @route   GET /api/market/forecast/:crop
// @access  Private
const getMarketForecast = async (req, res) => {
    try {
        const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        const payload = { crop: req.params.crop, district: req.query.district || 'All' };
        
        const response = await axios.post(`${mlUrl}/predict/price`, payload);

        if (response.data.success) {
            res.status(200).json({ success: true, data: response.data.data });
        } else {
            res.status(400).json({ success: false, error: 'ML prediction failed' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to contact ML service: ' + error.message });
    }
};

module.exports = {
    getMarketPrices,
    getMarketForecast
};
