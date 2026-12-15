
require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, HOST, () => {
            console.log(`Mera Ghar Backend running on port ${PORT}`);
            console.log(`Local URL: http://localhost:${PORT}`);
            console.log(`Network URL: http://YOUR_LAPTOP_IP:${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
