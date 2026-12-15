
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const authenticate = (req, res, next) => {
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

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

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

        req.user = {
            userId: decoded.userId,
            role: decoded.role,
            societyId: decoded.societyId
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token'
        });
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
