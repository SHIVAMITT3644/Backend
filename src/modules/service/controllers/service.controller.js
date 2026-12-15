
const serviceService = require('../services/service.service');

const createService = async (req, res, next) => {
    try {
        const service = await serviceService.createService(req.body);

        res.status(201).json({
            success: true,
            message: 'Service category created successfully',
            data: service
        });
    } catch (error) {
        next(error);
    }
};

const getAllServices = async (req, res, next) => {
    try {
        const services = await serviceService.getAllServices(
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            count: services.length,
            data: services
        });
    } catch (error) {
        next(error);
    }
};

const getServiceById = async (req, res, next) => {
    try {
        const service = await serviceService.getServiceById(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            data: service
        });
    } catch (error) {
        next(error);
    }
};

const updateService = async (req, res, next) => {
    try {
        const service = await serviceService.updateService(
            req.params.id,
            req.query.societyId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Service category updated successfully',
            data: service
        });
    } catch (error) {
        next(error);
    }
};

const deleteService = async (req, res, next) => {
    try {
        await serviceService.deleteService(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            message: 'Service category deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createService,
    getAllServices,
    getServiceById,
    updateService,
    deleteService
};
