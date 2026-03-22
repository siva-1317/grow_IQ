const express = require('express');
const router = express.Router();
const { getCropPlans, createCropPlan, getCropPlan, updateCropPlan, suggestCrops } = require('../controllers/cropController');
const { protect } = require('../middleware/authMiddleware');

router.get('/plans', protect, getCropPlans);
router.post('/plans', protect, createCropPlan);
router.get('/plans/:id', protect, getCropPlan);
router.put('/plans/:id', protect, updateCropPlan);
router.post('/suggest', protect, suggestCrops);

module.exports = router;
