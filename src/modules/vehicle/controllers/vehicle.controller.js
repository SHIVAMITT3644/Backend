
const vehicleService = require('../services/vehicle.service');

// Create vehicle
const createVehicle = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.createVehicle(
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Vehicle created successfully',
            data: vehicle
        });
    } catch (error) {
        next(error);
    }
};

// Get all vehicles - Admin only
const getAllVehicles = async (req, res, next) => {
    try {
        const vehicles = await vehicleService.getAllVehicles(
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });
    } catch (error) {
        next(error);
    }
};

// Get vehicles by flat
const getVehiclesByFlat = async (req, res, next) => {
    try {
        const vehicles = await vehicleService.getVehiclesByFlat(
            req.params.flatId,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });
    } catch (error) {
        next(error);
    }
};

// Get one vehicle
const getVehicleById = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.getVehicleById(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            data: vehicle
        });
    } catch (error) {
        next(error);
    }
};

// Update vehicle
const updateVehicle = async (req, res, next) => {
    try {
        const vehicle = await vehicleService.updateVehicle(
            req.params.id,
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Vehicle updated successfully',
            data: vehicle
        });
    } catch (error) {
        next(error);
    }
};

// Delete vehicle
const deleteVehicle = async (req, res, next) => {
    try {
        await vehicleService.deleteVehicle(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Vehicle deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createVehicle,
    getAllVehicles,
    getVehiclesByFlat,
    getVehicleById,
    updateVehicle,
    deleteVehicle
};
