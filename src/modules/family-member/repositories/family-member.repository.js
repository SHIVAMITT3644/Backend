
const FamilyMember = require('../family-member.model');

const create = async (memberData) => {
    return await FamilyMember.create(memberData);
};

const findAll = async (societyId) => {
    return await FamilyMember.find({ societyId })
        .populate('flatId', 'blockNumber flatNumber bhkType')
        .sort({ createdAt: -1 });
};

const findById = async (id, societyId) => {
    return await FamilyMember.findOne({
        _id: id,
        societyId
    }).populate('flatId', 'blockNumber flatNumber bhkType');
};

const findByFlat = async (flatId, societyId) => {
    return await FamilyMember.find({
        flatId,
        societyId
    }).sort({ name: 1 });
};

const updateById = async (id, societyId, updateData) => {
    return await FamilyMember.findOneAndUpdate(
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
    return await FamilyMember.findOneAndDelete({
        _id: id,
        societyId
    });
};

const deleteByFlat = async (flatId, societyId) => {
    return await FamilyMember.deleteMany({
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
