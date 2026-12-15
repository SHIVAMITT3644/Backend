
const mongoose = require('mongoose');

const domesticStaffRepository = require('../repositories/domestic-staff.repository');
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
        throw createError('Domestic staff can only be registered for an occupied flat', 400);
    }

    return flat;
};

const validateOwnerAccess = (flat, user) => {
    if (
        user.role === 'flatOwner' &&
        flat.ownerId.toString() !== user.userId
    ) {
        throw createError('You can only manage domestic staff of your own flats', 403);
    }
};

const createDomesticStaff = async (societyId, user, staffData) => {
    const flat = await validateFlat(staffData.flatId, societyId);

    validateOwnerAccess(flat, user);

    return await domesticStaffRepository.create({
        ...staffData,
        societyId
    });
};

const getAllDomesticStaff = async (societyId) => {
    return await domesticStaffRepository.findAll(societyId);
};

const getDomesticStaffByFlat = async (flatId, societyId, user) => {
    const flat = await validateFlat(flatId, societyId);

    validateOwnerAccess(flat, user);

    return await domesticStaffRepository.findByFlat(flatId, societyId);
};

const getDomesticStaffById = async (id, societyId, user) => {
    validateObjectId(id, 'domestic staff ID');

    const staff = await domesticStaffRepository.findById(id, societyId);

    if (!staff) {
        throw createError('Domestic staff not found', 404);
    }

    const flat = await Flat.findOne({
        _id: staff.flatId._id,
        societyId
    });

    if (!flat) {
        throw createError('Flat not found', 404);
    }

    validateOwnerAccess(flat, user);

    return staff;
};

const updateDomesticStaff = async (id, societyId, user, updateData) => {
    validateObjectId(id, 'domestic staff ID');

    const staff = await domesticStaffRepository.findById(id, societyId);

    if (!staff) {
        throw createError('Domestic staff not found', 404);
    }

    const flat = await Flat.findOne({
        _id: staff.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    // Staff cannot be moved to another flat through this API.
    delete updateData.flatId;
    delete updateData.societyId;

    return await domesticStaffRepository.updateById(
        id,
        societyId,
        updateData
    );
};

const deleteDomesticStaff = async (id, societyId, user) => {
    validateObjectId(id, 'domestic staff ID');

    const staff = await domesticStaffRepository.findById(id, societyId);

    if (!staff) {
        throw createError('Domestic staff not found', 404);
    }

    const flat = await Flat.findOne({
        _id: staff.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    return await domesticStaffRepository.deleteById(id, societyId);
};

module.exports = {
    createDomesticStaff,
    getAllDomesticStaff,
    getDomesticStaffByFlat,
    getDomesticStaffById,
    updateDomesticStaff,
    deleteDomesticStaff
};
