const mongoose = require('mongoose');

const yieldRecordSchema = new mongoose.Schema({
    planId: { type: mongoose.Schema.Types.ObjectId, ref: 'CropPlan', required: true },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    samplePoints: [{
        location: String,
        weightKg: Number,
        dateSampled: Date
    }],
    predictedYieldKg: { type: Number },
    confidenceLowKg: { type: Number },
    confidenceHighKg: { type: Number },
    actualYieldKg: { type: Number }, // Entered after harvest
    recommendedHarvestDateStart: { type: Date },
    recommendedHarvestDateEnd: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('YieldRecord', yieldRecordSchema);
