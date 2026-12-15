
const Vehicle = require('../vehicle.model');

const create = async (vehicleData) => {
    return await Vehicle.create(vehicleData);
};

const findAll = async (societyId) => {
    return await Vehicle.find({ societyId })
        .populate('flatId', 'blockNumber flatNumber bhkType')
        .sort({ createdAt: -1 });
};

const findById = async (id, societyId) => {
    return await Vehicle.findOne({
        _id: id,
        societyId
    }).populate('flatId', 'blockNumber flatNumber bhkType');
};

const findByFlat = async (flatId, societyId) => {
    return await Vehicle.find({
        flatId,
        societyId
    }).sort({ createdAt: -1 });
};

const updateById = async (id, societyId, updateData) => {
    return await Vehicle.findOneAndUpdate(
        {
            _id: id,
            societyId
        },
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

const deleteById = async (id, societyId) => {
    return await Vehicle.findOneAndDelete({
        _id: id,
        societyId
    });
};

const deleteByFlat = async (flatId, societyId) => {
    return await Vehicle.deleteMany({
        flatId,
        societyId
    });
};

module.exports = {
    create,
    findAll,
    findById,
    findByFlat,
    updateById,
    deleteById,
    deleteByFlat
};
