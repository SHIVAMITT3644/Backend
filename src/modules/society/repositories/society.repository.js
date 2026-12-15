
const Society = require('../society.model');

// Create a new society
const create = async (societyData) => {
    return await Society.create(societyData);
};

// Get all societies
const findAll = async () => {
    return await Society.find().sort({ createdAt: -1 });
};

// Find society by ID
const findById = async (id) => {
    return await Society.findById(id);
};

// Update society by ID
const updateById = async (id, updateData) => {
    return await Society.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete society by ID
const deleteById = async (id) => {
    return await Society.findByIdAndDelete(id);
};

module.exports = {
    create,
    findAll,
    findById,
    updateById,
    deleteById
};