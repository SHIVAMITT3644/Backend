
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userRepository = require('../repositories/user.repository');

// Validate MongoDB ObjectId
const validateIds = (id, societyId) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('Invalid user ID');
        error.statusCode = 400;
        throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        const error = new Error('Invalid society ID');
        error.statusCode = 400;
        throw error;
    }
};

// Create Guard or Flat Owner - Admin only
const createUser = async (societyId, userData) => {
    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        const error = new Error('Invalid society ID');
        error.statusCode = 400;
        throw error;
    }

    if (!['guard', 'flatOwner'].includes(userData.role)) {
        const error = new Error('Only Guard and Flat Owner accounts can be created');
        error.statusCode = 400;
        throw error;
    }

    const existingEmail = await userRepository.findByEmail(
        userData.email,
        societyId
    );

    if (existingEmail) {
        const error = new Error('Email already registered in this society');
        error.statusCode = 409;
        throw error;
    }

    const existingMobile = await userRepository.findByMobileNumber(
        userData.mobileNumber,
        societyId
    );

    if (existingMobile) {
        const error = new Error('Mobile number already registered in this society');
        error.statusCode = 409;
        throw error;
    }

    if (userData.role === 'guard' && !userData.employeeId) {
        const error = new Error('Employee ID is required for Guard');
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 12);

    const user = await userRepository.create({
        ...userData,
        societyId,
        password: hashedPassword
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    return safeUser;
};

// Get all users of a society
const getAllUsers = async (societyId) => {
    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        const error = new Error('Invalid society ID');
        error.statusCode = 400;
        throw error;
    }

    return await userRepository.findAll(societyId);
};

// Get user by ID
const getUserById = async (id, societyId) => {
    validateIds(id, societyId);

    const user = await userRepository.findById(id, societyId);

    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Update user
const updateUser = async (id, societyId, updateData) => {
    validateIds(id, societyId);

    const user = await userRepository.updateById(
        id,
        societyId,
        updateData
    );

    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Delete user
const deleteUser = async (id, societyId) => {
    validateIds(id, societyId);

    const user = await userRepository.deleteById(id, societyId);

    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
