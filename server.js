
const express = require('express');

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// First GET API
app.get('/hii', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Hii! Welcome to Mera Ghar Backend'
    });
});

// Start local server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
