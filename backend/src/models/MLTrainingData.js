const mongoose = require('mongoose');

const mlTrainingDataSchema = new mongoose.Schema({
    // Important: farmerId is intentionally omitted or anonymised before saving
    crop: { type: String, required: true },
    soilType: { type: String },
    landAreaAcres: { type: Number },
    season: { type: String },
    irrigationType: { type: String },
    fertilizerKg: { type: Number },
    pesticideCount: { type: Number },
    daysToHarvest: { type: Number },
    sampleAvgKg: { type: Number },
    sampleVariance: { type: Number },
    actualYieldKg: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('MLTrainingData', mlTrainingDataSchema);
