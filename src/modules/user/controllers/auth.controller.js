
const authService = require('../services/auth.service');

// Register user
const register = async (req, res, next) => {
    try {
        const result = await authService.registerUser(req.body);

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Login user
const login = async (req, res, next) => {
    try {
        const result = await authService.loginUser(req.body);

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login
};
