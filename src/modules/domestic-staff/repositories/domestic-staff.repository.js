
const DomesticStaff = require('../domestic-staff.model');

const create = async (staffData) => {
    return await DomesticStaff.create(staffData);
};

const findAll = async (societyId) => {
    return await DomesticStaff.find({ societyId })
        .populate('flatId', 'blockNumber flatNumber bhkType')
        .sort({ createdAt: -1 });
};

const findById = async (id, societyId) => {
    return await DomesticStaff.findOne({
        _id: id,
        societyId
    }).populate('flatId', 'blockNumber flatNumber bhkType');
};

const findByFlat = async (flatId, societyId) => {
    return await DomesticStaff.find({
        flatId,
        societyId
    }).sort({ name: 1 });
};

const updateById = async (id, societyId, updateData) => {
    return await DomesticStaff.findOneAndUpdate(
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
    return await DomesticStaff.findOneAndDelete({
        _id: id,
        societyId
    });
};

const deleteByFlat = async (flatId, societyId) => {
    return await DomesticStaff.deleteMany({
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
