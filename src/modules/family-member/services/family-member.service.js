
const mongoose = require('mongoose');

const familyMemberRepository = require('../repositories/family-member.repository');
const Flat = require('../../flat/flat.model');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateObjectId = (id, fieldName = 'ID') => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw createError(`Invalid ${fieldName}`, 400);
    }
};

const validateFlat = async (flatId, societyId) => {
    validateObjectId(flatId, 'flat ID');

    const flat = await Flat.findOne({
        _id: flatId,
        societyId
    });

    if (!flat) {
        throw createError('Flat not found in this society', 404);
    }

    if (flat.status !== 'occupied' || !flat.ownerId) {
        throw createError('Family members can only be added to an occupied flat', 400);
    }

    return flat;
};

const validateOwnerAccess = (flat, user) => {
    if (
        user.role === 'flatOwner' &&
        flat.ownerId.toString() !== user.userId
    ) {
        throw createError('You can only manage family members of your own flats', 403);
    }
};

const createFamilyMember = async (societyId, user, memberData) => {
    const flat = await validateFlat(memberData.flatId, societyId);

    validateOwnerAccess(flat, user);

    return await familyMemberRepository.create({
        ...memberData,
        societyId
    });
};

const getAllFamilyMembers = async (societyId) => {
    return await familyMemberRepository.findAll(societyId);
};

const getFamilyMembersByFlat = async (flatId, societyId, user) => {
    const flat = await validateFlat(flatId, societyId);

    validateOwnerAccess(flat, user);

    return await familyMemberRepository.findByFlat(flatId, societyId);
};

const getFamilyMemberById = async (id, societyId, user) => {
    validateObjectId(id, 'family member ID');

    const member = await familyMemberRepository.findById(id, societyId);

    if (!member) {
        throw createError('Family member not found', 404);
    }

    const flat = await Flat.findOne({
        _id: member.flatId._id,
        societyId
    });

    if (!flat) {
        throw createError('Flat not found', 404);
    }

    validateOwnerAccess(flat, user);

    return member;
};

const updateFamilyMember = async (id, societyId, user, updateData) => {
    validateObjectId(id, 'family member ID');

    const member = await familyMemberRepository.findById(id, societyId);

    if (!member) {
        throw createError('Family member not found', 404);
    }

    const flat = await Flat.findOne({
        _id: member.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    // Family members cannot be moved to another flat through this API.
    delete updateData.flatId;
    delete updateData.societyId;

    return await familyMemberRepository.updateById(
        id,
        societyId,
        updateData
    );
};

const deleteFamilyMember = async (id, societyId, user) => {
    validateObjectId(id, 'family member ID');

    const member = await familyMemberRepository.findById(id, societyId);

    if (!member) {
        throw createError('Family member not found', 404);
    }

    const flat = await Flat.findOne({
        _id: member.flatId._id,
        societyId
    });

    validateOwnerAccess(flat, user);

    return await familyMemberRepository.deleteById(id, societyId);
};

module.exports = {
    createFamilyMember,
    getAllFamilyMembers,
    getFamilyMembersByFlat,
    getFamilyMemberById,
    updateFamilyMember,
    deleteFamilyMember
};
