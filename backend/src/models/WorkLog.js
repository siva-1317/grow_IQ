const mongoose = require('mongoose');

const workLogSchema = new mongoose.Schema({
    planId: { type: mongoose.Schema.Types.ObjectId, ref: 'CropPlan', required: true },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    date: { type: Date, default: Date.now },
    activityType: { type: String, enum: ['Planting', 'Watering', 'Fertilizing', 'Spraying', 'Weeding', 'Harvesting', 'Soil Testing', 'Other'], required: true },
    durationHours: { type: Number, required: true },
    workersCount: { type: Number, required: true },
    labourCostRs: { type: Number, required: true },
    notes: { type: String },
    photoUrl: { type: String } // Path or URL to uploaded photo
}, { timestamps: true });

module.exports = mongoose.model('WorkLog', workLogSchema);
