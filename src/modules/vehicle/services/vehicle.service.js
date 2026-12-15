
const mongoose = require('mongoose');

const vehicleRepository = require('../repositories/vehicle.repository');
const Flat = require('../../flat/flat.model');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateObjectId = (id, fieldName = 'ID') => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw createError(`Invalid ${fieldName}`, 400);
    }
};

const validateFlat = async (flatId, societyId) => {
    validateObjectId(flatId, 'flat ID');

    const flat = await Flat.findOne({
        _id: flatId,
        societyId
    });

    if (!flat) {
        throw createError('Flat not found in this society', 404);
    }

    if (flat.status !== 'occupied' || !flat.ownerId) {
        throw createError('Vehicles can only be added to an occupied flat', 400);
    }

    return flat;
};

const validateOwnerAccess = (flat, user) => {
    if (
        user.role === 'flatOwner' &&
        flat.ownerId.toString() !== user.userId
    ) {
        throw createError('You can only manage vehicles of your own flats', 403);
    }
};

const createVehicle = async (societyId, user, vehicleData) => {
    const flat = await validateFlat(vehicleData.flatId, societyId);

    validateOwnerAccess(flat, user);

    return await vehicleRepository.create({
        ...vehicleData,
        societyId,
        vehicleNumber: vehicleData.vehicleNumber.trim().toUpperCase()
    });
};

const getAllVehicles = async (societyId) => {
    return await vehicleRepository.findAll(societyId);
};

const getVehiclesByFlat = async (flatId, societyId, user) => {
    const flat = await validateFlat(flatId, societyId);

    validateOwnerAccess(flat, user);

    return await vehicleRepository.findByFlat(flatId, societyId);
};

const getVehicleById = async (id, societyId, user) => {
    validateObjectId(id, 'vehicle ID');

    const vehicle = await vehicleRepository.findById(id, societyId);

    if (!vehicle) {
        throw createError('Vehicle not found', 404);
    }

    const flat = await Flat.findOne({
        _id: vehicle.flatId._id,
        societyId
    });

    if (!flat) {
        throw createError('Flat not found', 404);
    }

    validateOwnerAccess(flat, user);

    return vehicle;
};

const updateVehicle = async (id, societyId, user, updateData) => {
    validateObjectId(id, 'vehicle ID');

    const vehicle = await vehicleRepository.findById(id, societyId);

    if (!vehicle) {
        throw createError('Vehicle not found', 404);
    }

    const flat = await Flat.findOne({
        _id: vehicle.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    // A vehicle cannot be moved to another flat through this API.
    delete updateData.flatId;
    delete updateData.societyId;

    if (updateData.vehicleNumber) {
        updateData.vehicleNumber = updateData.vehicleNumber.trim().toUpperCase();
    }

    return await vehicleRepository.updateById(
        id,
        societyId,
        updateData
    );
};

const deleteVehicle = async (id, societyId, user) => {
    validateObjectId(id, 'vehicle ID');

    const vehicle = await vehicleRepository.findById(id, societyId);

    if (!vehicle) {
        throw createError('Vehicle not found', 404);
    }

    const flat = await Flat.findOne({
        _id: vehicle.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    return await vehicleRepository.deleteById(id, societyId);
};

module.exports = {
    createVehicle,
    getAllVehicles,
    getVehiclesByFlat,
    getVehicleById,
    updateVehicle,
    deleteVehicle
};
