
const Flat = require('../flat.model');

const create = async (flatData) => {
    return await Flat.create(flatData);
};

const findAll = async (societyId) => {
    return await Flat.find({ societyId })
        .populate('ownerId', 'name email mobileNumber')
        .sort({ blockNumber: 1, flatNumber: 1 });
};

const findById = async (id, societyId) => {
    return await Flat.findOne({ _id: id, societyId })
        .populate('ownerId', 'name email mobileNumber');
};

const findByNumber = async (societyId, blockNumber, flatNumber) => {
    return await Flat.findOne({
        societyId,
        blockNumber,
        flatNumber
    });
};

const findByOwner = async (ownerId, societyId) => {
    return await Flat.find({ ownerId, societyId })
        .sort({ blockNumber: 1, flatNumber: 1 });
};

const updateById = async (id, societyId, updateData) => {
    return await Flat.findOneAndUpdate(
        { _id: id, societyId },
        updateData,
        {
            new: true,
            runValidators: true
        }
    ).populate('ownerId', 'name email mobileNumber');
};

const deleteById = async (id, societyId) => {
    return await Flat.findOneAndDelete({ _id: id, societyId });
};

module.exports = {
    create,
    findAll,
    findById,
    findByNumber,
    findByOwner,
    updateById,
    deleteById
};
