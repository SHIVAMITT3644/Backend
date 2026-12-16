
const StaffAttendance = require('../staff-attendance.model');

const createAttendance = async (attendanceData) => {
    return await StaffAttendance.create(attendanceData);
};

const findAll = async (societyId, filters = {}) => {
    return await StaffAttendance.find({
        societyId,
        ...filters
    })
        .populate('flatId', 'blockNumber flatNumber')
        .populate('staffId', 'name mobileNumber workType')
        .sort({ attendanceDate: -1, createdAt: -1 });
};

const findById = async (attendanceId, societyId) => {
    return await StaffAttendance.findOne({
        _id: attendanceId,
        societyId
    })
        .populate('flatId', 'blockNumber flatNumber')
        .populate('staffId', 'name mobileNumber workType');
};

const findByFlatAndDate = async (flatId, attendanceDate, societyId) => {
    return await StaffAttendance.find({
        flatId,
        societyId,
        attendanceDate
    })
        .populate('staffId', 'name mobileNumber workType')
        .sort({ createdAt: -1 });
};

const findByStaff = async (staffId, societyId) => {
    return await StaffAttendance.find({
        staffId,
        societyId
    })
        .populate('flatId', 'blockNumber flatNumber')
        .sort({ attendanceDate: -1 });
};

module.exports = {
    createAttendance,
    findAll,
    findById,
    findByFlatAndDate,
    findByStaff
};
