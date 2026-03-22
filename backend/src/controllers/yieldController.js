const YieldRecord = require('../models/YieldRecord');
const CropPlan = require('../models/CropPlan');
const MLTrainingData = require('../models/MLTrainingData');
const axios = require('axios');

// @desc    Predict Yield
// @route   POST /api/yield/predict
// @access  Private
const predictYield = async (req, res) => {
    try {
        const { planId, crop, soilType, landAreaAcres, season, irrigationType, fertilizerKg, pesticideCount, daysToHarvest, samplePoints } = req.body;
        
        // Calculate average and variance from samplePoints
        const weights = samplePoints.map(sp => sp.weightKg);
        const sampleAvgKg = weights.reduce((a, b) => a + b, 0) / weights.length;
        const sampleVariance = weights.reduce((a, b) => a + Math.pow(b - sampleAvgKg, 2), 0) / weights.length;

        const mlPayload = {
            crop, soil_type: soilType, land_area_acres: landAreaAcres, season, 
            irrigation_type: irrigationType, fertilizer_kg: fertilizerKg, 
            pesticide_count: pesticideCount, days_to_harvest: daysToHarvest, 
            sample_avg_kg: sampleAvgKg, sample_variance: sampleVariance
        };

        const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        const response = await axios.post(`${mlUrl}/predict/yield`, mlPayload);

        if (response.data.success) {
            const { predicted_yield_kg, range_low_kg, range_high_kg } = response.data.data;
            
            // Save or update Yield Record
            const yieldRecord = await YieldRecord.findOneAndUpdate(
                { planId },
                {
                    farmerId: req.user.id,
                    samplePoints,
                    predictedYieldKg: predicted_yield_kg,
                    confidenceLowKg: range_low_kg,
                    confidenceHighKg: range_high_kg
                },
                { new: true, upsert: true }
            );

            res.status(200).json({ success: true, data: yieldRecord });
        } else {
            res.status(400).json({ success: false, error: 'ML suggestion failed' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to contact ML service: ' + error.message });
    }
};

// @desc    Save actual yield after harvest
// @route   POST /api/yield/actual
// @access  Private
const saveActualYield = async (req, res) => {
    try {
        const { planId, actualYieldKg } = req.body;

        const yieldRecord = await YieldRecord.findOneAndUpdate(
            { planId, farmerId: req.user.id },
            { actualYieldKg },
            { new: true }
        );

        if (!yieldRecord) {
            return res.status(404).json({ success: false, error: 'Yield record not found' });
        }

        // Also save anonymised data to MLTrainingData
        const plan = await CropPlan.findById(planId);
        if (plan) {
            await MLTrainingData.create({
                crop: plan.selectedCrop || 'Unknown',
                soilType: plan.soilType,
                landAreaAcres: plan.landAreaAcres,
                season: plan.season,
                irrigationType: plan.waterSources[0] || 'Unknown', // Simplification
                actualYieldKg
                // Other fields would be populated from worklogs/investments in a prod app
            });
        }

        res.status(200).json({ success: true, data: yieldRecord });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    predictYield,
    saveActualYield
};
