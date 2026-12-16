
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const User = require('../modules/user/user.model');

const authenticate = async (req, res, next) => {
    let decoded;

    // Step 1: Verify JWT
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authentication token is required'
            });
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token'
            });
        }

        decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (
            !decoded.userId ||
            !mongoose.Types.ObjectId.isValid(decoded.userId) ||
            !decoded.societyId ||
            !mongoose.Types.ObjectId.isValid(decoded.societyId) ||
            !['admin', 'flatOwner', 'guard'].includes(decoded.role)
        ) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token'
            });
        }

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token'
        });
    }

    // Step 2: Verify that the user still exists and is active
    try {
        const user = await User.findOne({
            _id: decoded.userId,
            societyId: decoded.societyId,
            isActive: true
        }).select('name role societyId employeeId');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User account not found or inactive'
            });
        }

        // Reject tokens with outdated role information
        if (decoded.role !== user.role) {
            return res.status(401).json({
                success: false,
                message: 'User permissions have changed. Please login again'
            });
        }

        // Use trusted database information
        req.user = {
            userId: user._id.toString(),
            role: user.role,
            societyId: user.societyId.toString(),
            name: user.name,
            employeeId: user.employeeId
        };

        next();

    } catch (error) {
        next(error);
    }
};

// Role-based authorization
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'You are not authorized to access this resource'
            });
        }

        next();
    };
};

module.exports = {
    authenticate,
    authorize
};
