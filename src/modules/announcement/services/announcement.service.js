
const mongoose = require('mongoose');

const announcementRepository = require('../repositories/announcement.repository');

// Create announcement
const createAnnouncement = async (announcementData) => {
    return await announcementRepository.create(announcementData);
};

// Get all announcements with optional status filter
const getAllAnnouncements = async (filters) => {
    const { societyId, status } = filters;

    if (!mongoose.Types.ObjectId.isValid(societyId)) {
        const error = new Error('Invalid society ID');
        error.statusCode = 400;
        throw error;
    }

    if (status && !['active', 'closed'].includes(status)) {
        const error = new Error('Status must be active or closed');
        error.statusCode = 400;
        throw error;
    }

    return await announcementRepository.findAll({
        societyId,
        status
    });
};

// Get announcement by ID
const getAnnouncementById = async (id, societyId) => {
    const announcement = await announcementRepository.findById(
        id,
        societyId
    );

    if (!announcement) {
        const error = new Error('Announcement not found');
        error.statusCode = 404;
        throw error;
    }

    return announcement;
};

// Update announcement
const updateAnnouncement = async (id, societyId, updateData) => {
    const announcement = await announcementRepository.updateById(
        id,
        societyId,
        updateData
    );

    if (!announcement) {
        const error = new Error('Announcement not found');
        error.statusCode = 404;
        throw error;
    }

    return announcement;
};

// Delete announcement
const deleteAnnouncement = async (id, societyId) => {
    const announcement = await announcementRepository.deleteById(
        id,
        societyId
    );

    if (!announcement) {
        const error = new Error('Announcement not found');
        error.statusCode = 404;
        throw error;
    }

    return announcement;
};

module.exports = {
    createAnnouncement,
    getAllAnnouncements,
    getAnnouncementById,
    updateAnnouncement,
    deleteAnnouncement
};
