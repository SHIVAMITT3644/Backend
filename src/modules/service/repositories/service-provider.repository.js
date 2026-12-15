
const ServiceProvider = require('../service-provider.model');

const create = async (providerData) => {
    return await ServiceProvider.create(providerData);
};

const findAll = async (societyId) => {
    return await ServiceProvider.find({ societyId })
        .sort({ createdAt: -1 });
};

const findById = async (id, societyId) => {
    return await ServiceProvider.findOne({
        _id: id,
        societyId
    });
};

const findByService = async (societyId, serviceId) => {
    return await ServiceProvider.find({
        societyId,
        'services.serviceId': serviceId
    }).sort({ createdAt: -1 });
};

const updateById = async (id, societyId, updateData) => {
    return await ServiceProvider.findOneAndUpdate(
        { _id: id, societyId },
        updateData,
        { new: true, runValidators: true }
    );
};

const deleteById = async (id, societyId) => {
    return await ServiceProvider.findOneAndDelete({
        _id: id,
        societyId
    });
};

module.exports = {
    create,
    findAll,
    findById,
    findByService,
    updateById,
    deleteById
};
