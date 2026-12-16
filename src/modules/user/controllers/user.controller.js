
const userService = require('../services/user.service');

// Create Guard or Flat Owner - Admin only
const createUser = async (req, res, next) => {
    try {
        const user = await userService.createUser(
            req.user.societyId,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Get all users in logged-in user's society
const getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers(
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

// Get user by ID
const getUserById = async (req, res, next) => {
    try {
        const user = await userService.getUserById(
            req.params.id,
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Update user
const updateUser = async (req, res, next) => {
    try {
        const user = await userService.updateUser(
            req.params.id,
            req.user.societyId,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Delete user
const deleteUser = async (req, res, next) => {
    try {
        const user = await userService.deleteUser(
            req.params.id,
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
