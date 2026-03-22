const InvestmentLog = require('../models/InvestmentLog');

// @desc    Get all expenses for a plan
// @route   GET /api/investment/:planId
// @access  Private
const getInvestments = async (req, res) => {
    try {
        const logs = await InvestmentLog.find({ planId: req.params.planId, farmerId: req.user.id }).sort({ date: -1 });
        res.status(200).json({ success: true, data: logs });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Add expense
// @route   POST /api/investment/:planId
// @access  Private
const addInvestment = async (req, res) => {
    try {
        const log = await InvestmentLog.create({
            ...req.body,
            planId: req.params.planId,
            farmerId: req.user.id
        });
        res.status(201).json({ success: true, data: log });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Delete one expense
// @route   DELETE /api/investment/:planId/:id
// @access  Private
const deleteInvestment = async (req, res) => {
    try {
        const log = await InvestmentLog.findOneAndDelete({ _id: req.params.id, planId: req.params.planId, farmerId: req.user.id });
        if (!log) {
            return res.status(404).json({ success: false, error: 'Expense not found' });
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    getInvestments,
    addInvestment,
    deleteInvestment
};
