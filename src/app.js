
const express = require('express');
const routes = require('./routes');

const app = express();


// Parse incoming JSON request bodies
app.use(express.json({ limit: '10kb' }));

app.use(express.urlencoded({
    extended: true,
    limit: '10kb'
}));

app.use('/api/v1', routes);

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Mera Ghar Backend is running',
        version: 'v1'
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
});

// ========================================
// 5. Global Error Handler
// ========================================

app.use((err, req, res, next) => {
    console.error('Error:', err);

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON request body'
        });
    }

    // Handle duplicate MongoDB records
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'A record with this value already exists'
        });
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? 'Internal server error'
            : err.message
    });
});

module.exports = app;
