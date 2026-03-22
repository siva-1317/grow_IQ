const express = require('express');
const router = express.Router();
const { predictYield, saveActualYield } = require('../controllers/yieldController');
const { protect } = require('../middleware/authMiddleware');

router.post('/predict', protect, predictYield);
router.post('/actual', protect, saveActualYield);

module.exports = router;
