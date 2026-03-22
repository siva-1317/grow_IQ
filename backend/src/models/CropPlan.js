const mongoose = require('mongoose');

const cropPlanSchema = new mongoose.Schema({
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    landAreaAcres: { type: Number, required: true },
    soilType: { type: String, required: true },
    waterSources: [{ type: String }],
    season: { type: String, required: true },
    totalBudgetRs: { type: Number, required: true },
    rainfallMm: { type: Number },
    temperatureC: { type: Number },
    
    // ML Suggested or Override
    preferredCrop: { type: String },
    selectedCrop: { type: String },
    mlRank: { type: Number },
    confidencePercentage: { type: Number },
    
    status: { type: String, enum: ['Planned', 'Planted', 'Growing', 'Harvest', 'Completed'], default: 'Planned' },
    plantingDate: { type: Date },
    
    // Expectations
    expectedYieldPerAcre: { type: Number },
    estimatedRevenuePerAcre: { type: Number },
    estimatedCostPerAcre: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('CropPlan', cropPlanSchema);
