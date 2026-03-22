const mongoose = require('mongoose');

const diseaseReportSchema = new mongoose.Schema({
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    photoUrl: { type: String, required: true },
    crop: { type: String },
    
    // ML Results
    diseaseName: { type: String, required: true },
    confidencePercentage: { type: Number, required: true },
    severityLevel: { type: String, enum: ['Low', 'Medium', 'High'] },
    affectedAreaEstimatePercentage: { type: Number },
    recommendedTreatment: { type: String },
    applicationMethod: { type: String },
    estimatedYieldLossPercentage: { type: Number },
    
    actionTaken: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('DiseaseReport', diseaseReportSchema);
