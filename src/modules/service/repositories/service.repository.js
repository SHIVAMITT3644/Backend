
const Service = require('../service.model');

const create = async (serviceData) => {
    return await Service.create(serviceData);
};

const findAll = async (societyId) => {
    return await Service.find({ societyId })
        .sort({ name: 1 });
};

const findById = async (id, societyId) => {
    return await Service.findOne({ _id: id, societyId });
};

const updateById = async (id, societyId, updateData) => {
    return await Service.findOneAndUpdate(
        { _id: id, societyId },
        updateData,
        { new: true, runValidators: true }
    );
};

const deleteById = async (id, societyId) => {
    return await Service.findOneAndDelete({ _id: id, societyId });
};

module.exports = {
    create,
    findAll,
    findById,
    updateById,
    deleteById
};
