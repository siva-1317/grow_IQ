const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes will be imported here
const authRoutes = require('./routes/authRoutes');
const cropRoutes = require('./routes/cropRoutes');
const yieldRoutes = require('./routes/yieldRoutes');
const marketRoutes = require('./routes/marketRoutes');
const diseaseRoutes = require('./routes/diseaseRoutes');
const investmentRoutes = require('./routes/investmentRoutes');
const worklogRoutes = require('./routes/worklogRoutes');
const wasteRoutes = require('./routes/wasteRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/crop', cropRoutes);
app.use('/api/yield', yieldRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/disease', diseaseRoutes);
app.use('/api/investment', investmentRoutes);
app.use('/api/worklog', worklogRoutes);
app.use('/api/waste', wasteRoutes);

// Initialize scheduled cron jobs
const initCronJobs = require('./cron/retrainJob');
initCronJobs();

app.get('/', (req, res) => {
    res.send('AgriSystem Backend is running');
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => {
    console.error('MongoDB connection error:', err);
});
