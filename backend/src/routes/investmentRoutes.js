const express = require('express');
const router = express.Router();
const { getInvestments, addInvestment, deleteInvestment } = require('../controllers/investmentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:planId', protect, getInvestments);
router.post('/:planId', protect, addInvestment);
router.delete('/:planId/:id', protect, deleteInvestment);

module.exports = router;
