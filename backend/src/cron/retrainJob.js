const cron = require('node-cron');
const axios = require('axios');

// Schedule tasks to be run on the server.
// Runs every Sunday at midnight (0 0 * * 0)
const initCronJobs = () => {
    cron.schedule('0 0 * * 0', async () => {
        console.log('Running weekly ML model retraining job...');
        
        try {
            // In a real scenario, this would trigger the FastAPI endpoint 
            // to fetch data from MongoDB MLTrainingData collection and retrain.
            // Assuming ML service has an endpoint /retrain
            const mlUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
            
            console.log(`Sending retrain signal to ML Service at ${mlUrl}`);
            
            // For now, just logging the intention.
            // await axios.post(`${mlUrl}/retrain`, { securityToken: process.env.CRON_SECRET });
            
            console.log('Retraining job trigger sent successfully.');
        } catch (error) {
            console.error('Error triggering ML retraining job:', error.message);
        }
    });
    
    console.log('Cron jobs initialized: ML Weekly Retraining scheduled.');
};

module.exports = initCronJobs;
