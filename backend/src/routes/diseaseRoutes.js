const express = require('express');
const router = express.Router();
const { detectDisease, getDiseaseHistory } = require('../controllers/diseaseController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/detect', protect, upload.single('image'), detectDisease);
router.get('/history', protect, getDiseaseHistory);

module.exports = router;
