const Farmer = require('../models/Farmer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new farmer
// @route   POST /api/auth/register
// @access  Public
const registerFarmer = async (req, res) => {
    try {
        const { fullName, phone, password, village, district, state, preferredLanguage } = req.body;

        if (!fullName || !phone || !password || !village || !district || !state) {
            return res.status(400).json({ success: false, error: 'Please add all required fields' });
        }

        // Check if farmer exists
        const farmerExists = await Farmer.findOne({ phone });

        if (farmerExists) {
            return res.status(400).json({ success: false, error: 'Farmer already exists with this phone number' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create farmer
        const farmer = await Farmer.create({
            fullName,
            phone,
            password: hashedPassword,
            village,
            district,
            state,
            preferredLanguage
        });

        if (farmer) {
            res.status(201).json({
                success: true,
                data: {
                    _id: farmer.id,
                    fullName: farmer.fullName,
                    phone: farmer.phone,
                    token: generateToken(farmer._id),
                }
            });
        } else {
            res.status(400).json({ success: false, error: 'Invalid farmer data' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Authenticate a farmer
// @route   POST /api/auth/login
// @access  Public
const loginFarmer = async (req, res) => {
    try {
        const { phone, password } = req.body;

        // Check for farmer email
        const farmer = await Farmer.findOne({ phone });

        if (farmer && (await bcrypt.compare(password, farmer.password))) {
            res.json({
                success: true,
                data: {
                    _id: farmer.id,
                    fullName: farmer.fullName,
                    phone: farmer.phone,
                    token: generateToken(farmer._id),
                }
            });
        } else {
            res.status(400).json({ success: false, error: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get farmer data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.user.id).select('-password');
        res.status(200).json({ success: true, data: farmer });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    registerFarmer,
    loginFarmer,
    getMe
};
