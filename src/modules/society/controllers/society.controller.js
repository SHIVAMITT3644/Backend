
const societyService = require('../services/society.service');

// Create society
const createSociety = async (req, res, next) => {
    try {
        const society = await societyService.createSociety(req.body);

        res.status(201).json({
            success: true,
            message: 'Society created successfully',
            data: society
        });
    } catch (error) {
        next(error);
    }
};

// Get all societies
const getAllSocieties = async (req, res, next) => {
    try {
        const societies = await societyService.getAllSocieties();

        res.status(200).json({
            success: true,
            data: societies
        });
    } catch (error) {
        next(error);
    }
};

// Get society by ID
const getSocietyById = async (req, res, next) => {
    try {
        const society = await societyService.getSocietyById(req.params.societyId);

        res.status(200).json({
            success: true,
            data: society
        });
    } catch (error) {
        next(error);
    }
};

// Update society
const updateSociety = async (req, res, next) => {
    try {
        const society = await societyService.updateSociety(
            req.params.societyId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Society updated successfully',
            data: society
        });
    } catch (error) {
        next(error);
    }
};

// Delete society
const deleteSociety = async (req, res, next) => {
    try {
        const society = await societyService.deleteSociety(req.params.societyId);

        res.status(200).json({
            success: true,
            message: 'Society deleted successfully',
            data: society
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSociety,
    getAllSocieties,
    getSocietyById,
    updateSociety,
    deleteSociety
};
