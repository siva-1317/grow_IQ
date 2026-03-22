const express = require('express');
const router = express.Router();
const { getWorklogs, addWorklog } = require('../controllers/worklogController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/:planId', protect, getWorklogs);
router.post('/:planId', protect, upload.single('image'), addWorklog);

module.exports = router;
