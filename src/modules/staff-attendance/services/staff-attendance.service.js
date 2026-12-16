
const mongoose = require('mongoose');

const attendanceRepository = require('../repositories/staff-attendance.repository');
const DomesticStaff = require('../../domestic-staff/domestic-staff.model');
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

const getIndiaStartOfDay = () => {
    const now = new Date();

    const indiaDate = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(now);

    const [year, month, day] = indiaDate.split('-').map(Number);

    return new Date(
        Date.UTC(year, month - 1, day) - (5.5 * 60 * 60 * 1000)
    );
};

// Mark attendance - Guard only
const markAttendance = async (societyId, user, attendanceData) => {
    if (user.role !== 'guard') {
        throw createError('Only guards can mark attendance', 403);
    }

    validateObjectId(attendanceData.flatId, 'flat ID');
    validateObjectId(attendanceData.staffId, 'staff ID');

    if (!['present', 'absent'].includes(attendanceData.status)) {
        throw createError('Attendance status must be present or absent', 400);
    }

    const flat = await Flat.findOne({
        _id: attendanceData.flatId,
        societyId,
        status: 'occupied',
        ownerId: { $ne: null }
    });

    if (!flat) {
        throw createError('Occupied flat not found in this society', 404);
    }

    const staff = await DomesticStaff.findOne({
        _id: attendanceData.staffId,
        societyId,
        flatId: attendanceData.flatId
    });

    if (!staff) {
        throw createError('Domestic staff not found for this flat', 404);
    }

    const attendanceDate = getIndiaStartOfDay();

    try {
        return await attendanceRepository.createAttendance({
            societyId,
            flatId: attendanceData.flatId,
            staffId: attendanceData.staffId,
            attendanceDate,
            status: attendanceData.status,
            markedBy: user.userId,
            markedByName: user.name,
            markedByEmployeeId: user.employeeId
        });
    } catch (error) {
        if (error.code === 11000) {
            throw createError(
                'Attendance has already been marked for this staff member in this flat today',
                409
            );
        }

        throw error;
    }
};

// Admin sees all attendance.
// Flat Owner sees attendance only for their own flats.
const getAllAttendance = async (societyId, user, filters = {}) => {
    if (!['admin', 'flatOwner'].includes(user.role)) {
        throw createError('You are not authorized to view attendance history', 403);
    }

    if (user.role === 'admin') {
        return await attendanceRepository.findAll(societyId, filters);
    }

    const ownedFlats = await Flat.find({
        societyId,
        ownerId: user.userId
    }).select('_id');

    const ownedFlatIds = ownedFlats.map(flat => flat._id);

    if (filters.flatId) {
        validateObjectId(filters.flatId, 'flat ID');

        const ownsRequestedFlat = ownedFlatIds.some(
            id => id.toString() === filters.flatId
        );

        if (!ownsRequestedFlat) {
            throw createError('You can only view attendance for your own flats', 403);
        }
    }

    return await attendanceRepository.findAll(societyId, {
        ...filters,
        flatId: { $in: ownedFlatIds }
    });
};

// Admin and Flat Owner can view an individual attendance record.
// Flat Owner must own the associated flat.
const getAttendanceById = async (id, societyId, user) => {
    if (!['admin', 'flatOwner'].includes(user.role)) {
        throw createError('You are not authorized to view attendance history', 403);
    }

    validateObjectId(id, 'attendance ID');

    const attendance = await attendanceRepository.findById(id, societyId);

    if (!attendance) {
        throw createError('Attendance record not found', 404);
    }

    if (user.role === 'flatOwner') {
        const ownsFlat = await Flat.exists({
            _id: attendance.flatId._id,
            societyId,
            ownerId: user.userId
        });

        if (!ownsFlat) {
            throw createError('You can only view attendance for your own flats', 403);
        }
    }

    return attendance;
};

module.exports = {
    markAttendance,
    getAllAttendance,
    getAttendanceById
};
