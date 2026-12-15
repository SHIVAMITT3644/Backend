
const flatService = require('../services/flat.service');

// Create flat
const createFlat = async (req, res, next) => {
    try {
        const flat = await flatService.createFlat(
            req.user.societyId,
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Flat created successfully',
            data: flat
        });
    } catch (error) {
        next(error);
    }
};

// Get all flats or owner's flats
const getAllFlats = async (req, res, next) => {
    try {
        let flats;

        if (req.user.role === 'flatOwner') {
            flats = await flatService.getMyFlats(
                req.user.userId,
                req.user.societyId
            );
        } else {
            flats = await flatService.getAllFlats(
                req.user.societyId
            );
        }

        res.status(200).json({
            success: true,
            count: flats.length,
            data: flats
        });
    } catch (error) {
        next(error);
    }
};

// Get one flat
const getFlatById = async (req, res, next) => {
    try {
        const flat = await flatService.getFlatById(
            req.params.id,
            req.user.societyId
        );

        // Flat Owners can only view their own flats.
        if (
            req.user.role === 'flatOwner' &&
            (!flat.ownerId ||
                flat.ownerId._id.toString() !== req.user.userId)
        ) {
            return res.status(403).json({
                success: false,
                message: 'You are not authorized to view this flat'
            });
        }

        res.status(200).json({
            success: true,
            data: flat
        });
    } catch (error) {
        next(error);
    }
};

// Assign flat to owner
const assignFlat = async (req, res, next) => {
    try {
        const flat = await flatService.assignFlat(
            req.params.id,
            req.user.societyId,
            req.body.ownerId
        );

        res.status(200).json({
            success: true,
            message: 'Flat assigned successfully',
            data: flat
        });
    } catch (error) {
        next(error);
    }
};

// Make flat vacant
const makeFlatVacant = async (req, res, next) => {
    try {
        const flat = await flatService.makeFlatVacant(
            req.params.id,
            req.user.societyId
        );

        res.status(200).json({
            success: true,
            message: 'Flat is now vacant',
            data: flat
        });
    } catch (error) {
        next(error);
    }
};

// Update flat details
const updateFlat = async (req, res, next) => {
    try {
        const flat = await flatService.updateFlat(
            req.params.id,
            req.user.societyId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Flat updated successfully',
            data: flat
        });
    } catch (error) {
        next(error);
    }
};

// Delete flat
const deleteFlat = async (req, res, next) => {
    try {
        await flatService.deleteFlat(
            req.params.id,
            req.user.societyId
        );

        res.status(200).json({
            success: true,
            message: 'Flat deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createFlat,
    getAllFlats,
    getFlatById,
    assignFlat,
    makeFlatVacant,
    updateFlat,
    deleteFlat
};
