
const attendanceService = require('../services/staff-attendance.service');

// Convert YYYY-MM-DD into the stored India-time day boundary.
const parseIndiaDate = (dateString) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return null;
    }

    const [year, month, day] = dateString.split('-').map(Number);

    const checkDate = new Date(Date.UTC(year, month - 1, day));

    if (
        checkDate.getUTCFullYear() !== year ||
        checkDate.getUTCMonth() !== month - 1 ||
        checkDate.getUTCDate() !== day
    ) {
        return null;
    }

    // India UTC offset: +05:30
    return new Date(
        Date.UTC(year, month - 1, day) - (5.5 * 60 * 60 * 1000)
    );
};

const markAttendance = async (req, res, next) => {
    try {
        const attendance = await attendanceService.markAttendance(
            req.user.societyId,
            req.user,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Attendance marked successfully',
            data: attendance
        });
    } catch (error) {
        next(error);
    }
};

const getAllAttendance = async (req, res, next) => {
    try {
        const filters = {};

        if (req.query.flatId) {
            filters.flatId = req.query.flatId;
        }

        if (req.query.staffId) {
            filters.staffId = req.query.staffId;
        }

        if (req.query.status) {
            if (!['present', 'absent'].includes(req.query.status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Status must be present or absent'
                });
            }

            filters.status = req.query.status;
        }

        if (req.query.date) {
            const attendanceDate = parseIndiaDate(req.query.date);

            if (!attendanceDate) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid date. Use YYYY-MM-DD format.'
                });
            }

            filters.attendanceDate = attendanceDate;
        }

        const attendance = await attendanceService.getAllAttendance(
            req.user.societyId,
            req.user,
            filters
        );

        return res.status(200).json({
            success: true,
            count: attendance.length,
            data: attendance
        });
    } catch (error) {
        next(error);
    }
};

const getAttendanceById = async (req, res, next) => {
    try {
        const attendance = await attendanceService.getAttendanceById(
            req.params.id,
            req.user.societyId,
            req.user
        );

        return res.status(200).json({
            success: true,
            data: attendance
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    markAttendance,
    getAllAttendance,
    getAttendanceById
};
