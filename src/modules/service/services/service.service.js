
const mongoose = require('mongoose');
const serviceRepository = require('../repositories/service.repository');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateSocietyId = (societyId) => {
    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        throw createError('Invalid society ID', 400);
    }
};

const createService = async (serviceData) => {
    validateSocietyId(serviceData.societyId);

    return await serviceRepository.create(serviceData);
};

const getAllServices = async (societyId) => {
    validateSocietyId(societyId);

    return await serviceRepository.findAll(societyId);
};

const getServiceById = async (id, societyId) => {
    validateSocietyId(societyId);

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw createError('Invalid service ID', 400);
    }

    const service = await serviceRepository.findById(id, societyId);

    if (!service) {
        throw createError('Service not found', 404);
    }

    return service;
};

const updateService = async (id, societyId, updateData) => {
    await getServiceById(id, societyId);

    return await serviceRepository.updateById(
        id,
        societyId,
        updateData
    );
};

const deleteService = async (id, societyId) => {
    const service = await getServiceById(id, societyId);

    return await serviceRepository.deleteById(
        service._id,
        societyId
    );
};

module.exports = {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService
};
