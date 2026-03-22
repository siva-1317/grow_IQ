// @desc    Get ML waste suggestions
// @route   GET /api/waste/suggestions/:type
// @access  Private
const getWasteSuggestions = async (req, res) => {
    try {
        const type = req.params.type.toLowerCase();
        let suggestions = [];
        
        // Dummy logic responding based on type
        if (type.includes('stalk') || type.includes('husk')) {
            suggestions = [
                { title: "Bio-fuel Pellets", valueEst: "Rs 15/kg", description: "Convert dry stalks into bio-fuel for local industries." }
            ];
        } else {
            suggestions = [
                { title: "Compost Making", valueEst: "Rs 5/kg", description: "Mix with manure to make rich compost for next season." },
                { title: "Biogas Generation", valueEst: "Energy Savings", description: "Use in biogas digester to generate cooking fuel." }
            ];
        }
        
        // ML call omitted for brevity but can be added similarly
        res.status(200).json({ success: true, data: suggestions });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get nearby waste buyers
// @route   GET /api/waste/buyers/:district
// @access  Private
const getNearbyBuyers = async (req, res) => {
    try {
        const buyers = [
            { name: "Green Energy Co.", contact: "+91 9876543210", buys: "Husk, Stalks", pricePerKg: "Rs 4" },
            { name: "District Compost Center", contact: "+91 8765432109", buys: "Mixed Waste, Leaves", pricePerKg: "Rs 2" }
        ];
        res.status(200).json({ success: true, data: buyers });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    getWasteSuggestions,
    getNearbyBuyers
};
