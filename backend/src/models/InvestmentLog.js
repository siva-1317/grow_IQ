const mongoose = require('mongoose');

const investmentLogSchema = new mongoose.Schema({
    planId: { type: mongoose.Schema.Types.ObjectId, ref: 'CropPlan', required: true },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer', required: true },
    category: { type: String, enum: ['Seeds', 'Fertilizer', 'Pesticide', 'Labour', 'Irrigation', 'Equipment', 'Transport', 'Other'], required: true },
    amountRs: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    notes: { type: String },
    receiptPhotoUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('InvestmentLog', investmentLogSchema);
