
const societyRepository = require('../repositories/society.repository');

// Create society
const createSociety = async (societyData) => {
    return await societyRepository.create(societyData);
};

// Get all societies
const getAllSocieties = async () => {
    return await societyRepository.findAll();
};

// Get society by ID
const getSocietyById = async (id) => {
    const society = await societyRepository.findById(id);

    if (!society) {
        const error = new Error('Society not found');
        error.statusCode = 404;
        throw error;
    }

    return society;
};

// Update society
const updateSociety = async (id, updateData) => {
    const society = await societyRepository.updateById(id, updateData);

    if (!society) {
        const error = new Error('Society not found');
        error.statusCode = 404;
        throw error;
    }

    return society;
};

// Delete society
const deleteSociety = async (id) => {
    const society = await societyRepository.deleteById(id);

    if (!society) {
        const error = new Error('Society not found');
        error.statusCode = 404;
        throw error;
    }

    return society;
};

module.exports = {
    createSociety,
    getAllSocieties,
    getSocietyById,
    updateSociety,
    deleteSociety
};
