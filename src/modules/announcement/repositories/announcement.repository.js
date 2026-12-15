
const Announcement = require('../announcement.model');

// Create a new announcement
const create = async (announcementData) => {
    return await Announcement.create(announcementData);
};

// Get announcements with optional status filter
// Results are sorted from latest to oldest
const findAll = async ({ societyId, status }) => {
    const filter = { societyId };

    if (status) {
        filter.status = status;
    }

    return await Announcement.find(filter)
        .sort({ createdAt: -1 });
};

// Find one announcement by ID within a society
const findById = async (id, societyId) => {
    return await Announcement.findOne({
        _id: id,
        societyId
    });
};

// Update an announcement within a society
const updateById = async (id, societyId, updateData) => {
    return await Announcement.findOneAndUpdate(
        { _id: id, societyId },
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete an announcement within a society
const deleteById = async (id, societyId) => {
    return await Announcement.findOneAndDelete({
        _id: id,
        societyId
    });
};

module.exports = {
    create,
    findAll,
    findById,
    updateById,
    deleteById
};
