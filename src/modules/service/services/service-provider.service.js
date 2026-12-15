
const mongoose = require('mongoose');

const providerRepository = require('../repositories/service-provider.repository');
const serviceRepository = require('../repositories/service.repository');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateIds = (id, societyId) => {
    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        throw createError('Invalid society ID', 400);
    }

    if (id && !mongoose.Types.ObjectId.isValid(id)) {
        throw createError('Invalid provider ID', 400);
    }
};

const validateProviderServices = async (services, societyId) => {
    if (!Array.isArray(services) || services.length === 0) {
        throw createError('At least one service is required', 400);
    }

    for (const item of services) {
        if (!mongoose.Types.ObjectId.isValid(item.serviceId)) {
            throw createError('Invalid service ID', 400);
        }

        const service = await serviceRepository.findById(
            item.serviceId,
            societyId
        );

        if (!service) {
            throw createError(
                'A selected service does not belong to this society',
                400
            );
        }
    }
};

const createProvider = async (providerData) => {
    validateIds(null, providerData.societyId);

    await validateProviderServices(
        providerData.services,
        providerData.societyId
    );

    return await providerRepository.create(providerData);
};

const getAllProviders = async (societyId) => {
    validateIds(null, societyId);

    return await providerRepository.findAll(societyId);
};

const getProvidersByService = async (societyId, serviceId) => {
    validateIds(serviceId, societyId);

    const service = await serviceRepository.findById(
        serviceId,
        societyId
    );

    if (!service) {
        throw createError('Service not found', 404);
    }

    return await providerRepository.findByService(
        societyId,
        serviceId
    );
};

const getProviderById = async (id, societyId) => {
    validateIds(id, societyId);

    const provider = await providerRepository.findById(id, societyId);

    if (!provider) {
        throw createError('Service provider not found', 404);
    }

    return provider;
};

const updateProvider = async (id, societyId, updateData) => {
    await getProviderById(id, societyId);

    if (updateData.services) {
        await validateProviderServices(updateData.services, societyId);
    }

    return await providerRepository.updateById(
        id,
        societyId,
        updateData
    );
};

const deleteProvider = async (id, societyId) => {
    await getProviderById(id, societyId);

    return await providerRepository.deleteById(id, societyId);
};

// Add a rating and recalculate the person's overall rating.
const addRating = async (id, societyId, ratingData) => {
    const provider = await getProviderById(id, societyId);

    const alreadyRated = provider.ratings.some(
        (item) => item.flatId.toString() === ratingData.flatId
    );

    if (alreadyRated) {
        throw createError(
            'This flat has already rated this service provider',
            409
        );
    }

    const ratings = [
        ...provider.ratings,
        {
            flatId: ratingData.flatId,
            rating: ratingData.rating,
            review: ratingData.review
        }
    ];

    const totalRating = ratings.reduce(
        (total, item) => total + item.rating,
        0
    );

    return await providerRepository.updateById(
        id,
        societyId,
        {
            ratings,
            overallRating: Number(
                (totalRating / ratings.length).toFixed(2)
            ),
            numberOfReviews: ratings.length
        }
    );
};

module.exports = {
    createProvider,
    getAllProviders,
    getProvidersByService,
    getProviderById,
    updateProvider,
    deleteProvider,
    addRating
};
