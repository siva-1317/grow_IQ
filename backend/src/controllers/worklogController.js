const WorkLog = require('../models/WorkLog');

// @desc    Get all logs for a plan
// @route   GET /api/worklog/:planId
// @access  Private
const getWorklogs = async (req, res) => {
    try {
        const logs = await WorkLog.find({ planId: req.params.planId, farmerId: req.user.id }).sort({ date: -1 });
        res.status(200).json({ success: true, data: logs });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Add log entry
// @route   POST /api/worklog/:planId
// @access  Private
const addWorklog = async (req, res) => {
    try {
        let photoUrl = '';
        if (req.file) {
            photoUrl = `/uploads/${req.file.filename}`;
        }
        
        const log = await WorkLog.create({
            ...req.body,
            planId: req.params.planId,
            farmerId: req.user.id,
            photoUrl
        });
        res.status(201).json({ success: true, data: log });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    getWorklogs,
    addWorklog
};
