const express = require('express');
const router = express.Router();
const { getWasteSuggestions, getNearbyBuyers } = require('../controllers/wasteController');
const { protect } = require('../middleware/authMiddleware');

router.get('/suggestions/:type', protect, getWasteSuggestions);
router.get('/buyers/:district', protect, getNearbyBuyers);

module.exports = router;
