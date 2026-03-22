const mongoose = require('mongoose');

const marketPriceSchema = new mongoose.Schema({
    crop: { type: String, required: true },
    district: { type: String, required: true },
    mandiName: { type: String, required: true },
    date: { type: Date, required: true },
    priceRsPerKg: { type: Number, required: true }
}, { timestamps: true });

// For querying recent prices
marketPriceSchema.index({ crop: 1, district: 1, date: -1 });

module.exports = mongoose.model('MarketPrice', marketPriceSchema);
