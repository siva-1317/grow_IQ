const DiseaseReport = require('../models/DiseaseReport');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

// @desc    Upload photo and get disease detection result
// @route   POST /api/disease/detect
// @access  Private
const detectDisease = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No image uploaded' });
        }

        const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
        
        // Prepare multipart form data for Python
        const form = new FormData();
        const filePath = path.resolve(req.file.path);
        form.append('file', fs.createReadStream(filePath));

        // Node forwards image to Python
        const response = await axios.post(`${mlUrl}/predict/disease`, form, {
            headers: {
                ...form.getHeaders()
            }
        });

        if (response.data.success) {
            const mlData = response.data.data;

            // Save detection result to DB
            const report = await DiseaseReport.create({
                farmerId: req.user.id,
                photoUrl: `/uploads/${req.file.filename}`,
                crop: req.body.crop || 'Unknown',
                diseaseName: mlData.disease_name,
                confidencePercentage: mlData.confidence,
                severityLevel: mlData.severity_level,
                affectedAreaEstimatePercentage: mlData.affected_area_estimate_percentage,
                recommendedTreatment: mlData.recommended_treatment,
                applicationMethod: mlData.application_method,
                estimatedYieldLossPercentage: mlData.estimated_yield_loss_percentage
            });

            res.status(201).json({ success: true, data: report });
        } else {
            res.status(400).json({ success: false, error: 'ML detection failed' });
        }
    } catch (error) {
        console.error('Disease detection error:', error.message);
        res.status(500).json({ success: false, error: 'Failed to process image through ML service' });
    }
};

// @desc    Get farmer's disease history
// @route   GET /api/disease/history
// @access  Private
const getDiseaseHistory = async (req, res) => {
    try {
        const history = await DiseaseReport.find({ farmerId: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: history });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    detectDisease,
    getDiseaseHistory
};
