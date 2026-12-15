
const User = require('../user.model');

const create = async (userData) => {
    return await User.create(userData);
};

const findByEmail = async (email, societyId) => {
    return await User.findOne({ email, societyId }).select('+password');
};

const findByMobileNumber = async (mobileNumber, societyId) => {
    return await User.findOne({ mobileNumber, societyId }).select('+password');
};

const findById = async (id, societyId) => {
    return await User.findOne({ _id: id, societyId });
};

const findAll = async (societyId) => {
    return await User.find({ societyId }).sort({ createdAt: -1 });
};

const updateById = async (id, societyId, updateData) => {
    return await User.findOneAndUpdate(
        { _id: id, societyId },
        updateData,
        { new: true, runValidators: true }
    );
};

const deleteById = async (id, societyId) => {
    return await User.findOneAndDelete({ _id: id, societyId });
};

module.exports = {
    create,
    findByEmail,
    findByMobileNumber,
    findById,
    findAll,
    updateById,
    deleteById
};
