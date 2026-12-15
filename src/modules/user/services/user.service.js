
const mongoose = require('mongoose');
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
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
