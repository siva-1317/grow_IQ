const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    phone: { type: String, required: true, unique: true, match: /^\d{10}$/ },
    password: { type: String, required: true },
    village: { type: String, required: true },
    district: { type: String, required: true },
    state: { type: String, required: true },
    preferredLanguage: { type: String, enum: ['English', 'Tamil'], default: 'English' },
    
    // Farm Details
    totalLandAcres: { type: Number, default: 0 },
    primaryCrops: [{ type: String }],
    soilTypes: [{ type: String }],
    waterSources: [{ type: String }],

    // Preferences
    shareDataAnonymously: { type: Boolean, default: true },
    receiveAlerts: { type: Boolean, default: true },
    unitsPreference: { type: String, enum: ['acres', 'hectares'], default: 'acres' }
}, { timestamps: true });

module.exports = mongoose.model('Farmer', farmerSchema);
