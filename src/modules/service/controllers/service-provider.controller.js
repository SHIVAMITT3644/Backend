
const providerService = require('../services/service-provider.service');

const createProvider = async (req, res, next) => {
    try {
        const provider = await providerService.createProvider(req.body);

        res.status(201).json({
            success: true,
            message: 'Service provider created successfully',
            data: provider
        });
    } catch (error) {
        next(error);
    }
};

const getAllProviders = async (req, res, next) => {
    try {
        const providers = await providerService.getAllProviders(
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            count: providers.length,
            data: providers
        });
    } catch (error) {
        next(error);
    }
};

const getProvidersByService = async (req, res, next) => {
    try {
        const providers = await providerService.getProvidersByService(
            req.query.societyId,
            req.params.serviceId
        );

        res.status(200).json({
            success: true,
            count: providers.length,
            data: providers
        });
    } catch (error) {
        next(error);
    }
};

const getProviderById = async (req, res, next) => {
    try {
        const provider = await providerService.getProviderById(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            data: provider
        });
    } catch (error) {
        next(error);
    }
};

const updateProvider = async (req, res, next) => {
    try {
        const provider = await providerService.updateProvider(
            req.params.id,
            req.query.societyId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Service provider updated successfully',
            data: provider
        });
    } catch (error) {
        next(error);
    }
};

const deleteProvider = async (req, res, next) => {
    try {
        await providerService.deleteProvider(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            message: 'Service provider deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

const addRating = async (req, res, next) => {
    try {
        const { societyId, ...ratingData } = req.body;

        const provider = await providerService.addRating(
            req.params.id,
            societyId,
            ratingData
        );

        res.status(201).json({
            success: true,
            message: 'Rating submitted successfully',
            data: provider
        });
    } catch (error) {
        next(error);
    }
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
