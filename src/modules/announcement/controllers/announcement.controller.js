
const announcementService = require('../services/announcement.service');

// Create announcement
const createAnnouncement = async (req, res, next) => {
    try {
        const announcement = await announcementService.createAnnouncement(
            req.body
        );

        res.status(201).json({
            success: true,
            message: 'Announcement created successfully',
            data: announcement
        });
    } catch (error) {
        next(error);
    }
};

// Get all announcements with optional status filter
const getAllAnnouncements = async (req, res, next) => {
    try {
        const { societyId, status } = req.query;

        const announcements = await announcementService.getAllAnnouncements({
            societyId,
            status
        });

        res.status(200).json({
            success: true,
            count: announcements.length,
            data: announcements
        });
    } catch (error) {
        next(error);
    }
};

// Get announcement by ID
const getAnnouncementById = async (req, res, next) => {
    try {
        const announcement = await announcementService.getAnnouncementById(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            data: announcement
        });
    } catch (error) {
        next(error);
    }
};

// Update announcement
const updateAnnouncement = async (req, res, next) => {
    try {
        const announcement = await announcementService.updateAnnouncement(
            req.params.id,
            req.query.societyId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: 'Announcement updated successfully',
            data: announcement
        });
    } catch (error) {
        next(error);
    }
};

// Delete announcement
const deleteAnnouncement = async (req, res, next) => {
    try {
        const announcement = await announcementService.deleteAnnouncement(
            req.params.id,
            req.query.societyId
        );

        res.status(200).json({
            success: true,
            message: 'Announcement deleted successfully',
            data: announcement
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createAnnouncement,
    getAllAnnouncements,
    getAnnouncementById,
    updateAnnouncement,
    deleteAnnouncement
};
