
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'mera_ghar'
        });

        console.log('MongoDB connected successfully');
        console.log('Database name:', mongoose.connection.name);
        console.log('Connected host:', mongoose.connection.host);

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
