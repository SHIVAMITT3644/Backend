
const familyMemberService = require('../services/family-member.service');

// Create family member
const createFamilyMember = async (req, res, next) => {
    try {
        const member = await familyMemberService.createFamilyMember(
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Family member created successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

// Get all family members in society (Admin only)
const getAllFamilyMembers = async (req, res, next) => {
    try {
        const members = await familyMemberService.getAllFamilyMembers(
            req.user.societyId
        );

        return res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });
    } catch (error) {
        next(error);
    }
};

// Get family members of a particular flat
const getFamilyMembersByFlat = async (req, res, next) => {
    try {
        const members = await familyMemberService.getFamilyMembersByFlat(
            req.params.flatId,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });
    } catch (error) {
        next(error);
    }
};

// Get one family member
const getFamilyMemberById = async (req, res, next) => {
    try {
        const member = await familyMemberService.getFamilyMemberById(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            data: member
        });
    } catch (error) {
        next(error);
    }
};

// Update family member
const updateFamilyMember = async (req, res, next) => {
    try {
        const member = await familyMemberService.updateFamilyMember(
            req.params.id,
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Family member updated successfully',
            data: member
        });
    } catch (error) {
        next(error);
    }
};

// Delete family member
const deleteFamilyMember = async (req, res, next) => {
    try {
        await familyMemberService.deleteFamilyMember(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Family member deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createFamilyMember,
    getAllFamilyMembers,
    getFamilyMembersByFlat,
    getFamilyMemberById,
    updateFamilyMember,
    deleteFamilyMember
};
