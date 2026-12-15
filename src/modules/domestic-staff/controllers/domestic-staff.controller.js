
const domesticStaffService = require('../services/domestic-staff.service');

// Create domestic staff
const createDomesticStaff = async (req, res, next) => {
    try {
        const staff = await domesticStaffService.createDomesticStaff(
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Domestic staff created successfully',
            data: staff
        });
    } catch (error) {
        next(error);
    }
};

// Get all domestic staff - Admin and Guard
const getAllDomesticStaff = async (req, res, next) => {
    try {
        const staff = await domesticStaffService.getAllDomesticStaff(
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            count: staff.length,
            data: staff
        });
    } catch (error) {
        next(error);
    }
};

// Get domestic staff by flat
const getDomesticStaffByFlat = async (req, res, next) => {
    try {
        const staff = await domesticStaffService.getDomesticStaffByFlat(
            req.params.flatId,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            count: staff.length,
            data: staff
        });
    } catch (error) {
        next(error);
    }
};

// Get one domestic staff record
const getDomesticStaffById = async (req, res, next) => {
    try {
        const staff = await domesticStaffService.getDomesticStaffById(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            data: staff
        });
    } catch (error) {
        next(error);
    }
};

// Update domestic staff
const updateDomesticStaff = async (req, res, next) => {
    try {
        const staff = await domesticStaffService.updateDomesticStaff(
            req.params.id,
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Domestic staff updated successfully',
            data: staff
        });
    } catch (error) {
        next(error);
    }
};

// Delete domestic staff
const deleteDomesticStaff = async (req, res, next) => {
    try {
        await domesticStaffService.deleteDomesticStaff(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Domestic staff deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createDomesticStaff,
    getAllDomesticStaff,
    getDomesticStaffByFlat,
    getDomesticStaffById,
    updateDomesticStaff,
    deleteDomesticStaff
};
