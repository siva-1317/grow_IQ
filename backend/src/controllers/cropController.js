const CropPlan = require('../models/CropPlan');
const axios = require('axios');

// @desc    Get all crop plans for a farmer
// @route   GET /api/crop/plans
// @access  Private
const getCropPlans = async (req, res) => {
    try {
        const plans = await CropPlan.find({ farmerId: req.user.id });
        res.status(200).json({ success: true, data: plans });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Create a new crop plan
// @route   POST /api/crop/plans
// @access  Private
const createCropPlan = async (req, res) => {
    try {
        const plan = await CropPlan.create({
            ...req.body,
            farmerId: req.user.id,
            status: 'Planned'
        });
        res.status(201).json({ success: true, data: plan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get single crop plan
// @route   GET /api/crop/plans/:id
// @access  Private
const getCropPlan = async (req, res) => {
    try {
        const plan = await CropPlan.findOne({ _id: req.params.id, farmerId: req.user.id });
        if (!plan) return res.status(404).json({ success: false, error: 'Plan not found' });
        res.status(200).json({ success: true, data: plan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update single crop plan
// @route   PUT /api/crop/plans/:id
// @access  Private
const updateCropPlan = async (req, res) => {
    try {
        const plan = await CropPlan.findOneAndUpdate(
            { _id: req.params.id, farmerId: req.user.id },
            req.body,
            { new: true }
        );
        if (!plan) return res.status(404).json({ success: false, error: 'Plan not found' });
        res.status(200).json({ success: true, data: plan });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get ML crop suggestions
// @route   POST /api/crop/suggest
// @access  Private
const suggestCrops = async (req, res) => {
    try {
        const {
            soilType,
            waterSources,
            season,
            landAreaAcres,
            totalBudgetRs,
            rainfallMm,
            temperatureC
        } = req.body

        const mlPayload = {
            soil_type:       soilType,
            water_source:    Array.isArray(waterSources) ? waterSources[0] : waterSources,
            season:          season.replace(/ \d{4}$/, '').trim(),
            land_area_acres: Number(landAreaAcres),
            budget_rs:       Number(totalBudgetRs),
            rainfall_mm:     Number(rainfallMm) || 500,
            temperature_c:   Number(temperatureC) || 28
        }

        console.log('Sending to ML:', mlPayload)

        const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000'
        const response = await axios.post(`${mlUrl}/predict/crop`, mlPayload)

        res.status(200).json({ success: true, data: response.data.data })

    } catch (error) {
        console.error('ML error:', error.message)
        res.status(500).json({ success: false, error: 'Failed to contact ML service' })
    }
}

module.exports = {
    getCropPlans,
    createCropPlan,
    getCropPlan,
    updateCropPlan,
    suggestCrops
};
