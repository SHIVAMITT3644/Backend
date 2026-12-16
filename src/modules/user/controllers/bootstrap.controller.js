
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const User = require('../user.model');
const Society = require('../../society/society.model');

const SOCIETY_ID = '6b1e2794e7148b473b6154f0';

const createFirstAdmin = async (req, res, next) => {
    const session = await mongoose.startSession();

    try {
        const bootstrapSecret = req.headers['x-bootstrap-secret'];

        if (
            !process.env.ADMIN_BOOTSTRAP_SECRET ||
            !bootstrapSecret ||
            bootstrapSecret !== process.env.ADMIN_BOOTSTRAP_SECRET
        ) {
            return res.status(403).json({
                success: false,
                message: 'Invalid bootstrap secret'
            });
        }

        const { name, email, mobileNumber, password } = req.body;

        if (!name || !email || !mobileNumber || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, mobile number and password are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters'
            });
        }

        let createdAdmin;

        await session.withTransaction(async () => {
            const society = await Society.findById(SOCIETY_ID).session(session);

            if (!society) {
                throw new Error('Royal Heights society not found');
            }

            const existingAdmin = await User.findOne({
                societyId: SOCIETY_ID,
                role: 'admin'
            }).session(session);

            if (society.adminId || existingAdmin) {
                throw new Error('Admin already exists for this society');
            }

            const existingEmail = await User.findOne({
                email: email.toLowerCase().trim()
            }).session(session);

            if (existingEmail) {
                throw new Error('This email is already registered');
            }

            const existingMobile = await User.findOne({
                societyId: SOCIETY_ID,
                mobileNumber: mobileNumber.trim()
            }).session(session);

            if (existingMobile) {
                throw new Error('This mobile number is already registered');
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const [admin] = await User.create(
                [{
                    name,
                    email,
                    mobileNumber,
                    password: hashedPassword,
                    role: 'admin',
                    societyId: SOCIETY_ID
                }],
                { session }
            );

            const updatedSociety = await Society.findOneAndUpdate(
                {
                    _id: SOCIETY_ID,
                    adminId: null
                },
                {
                    $set: { adminId: admin._id }
                },
                {
                    new: true,
                    session
                }
            );

            if (!updatedSociety) {
                throw new Error('Society already has an Admin');
            }

            createdAdmin = admin;
        });

        return res.status(201).json({
            success: true,
            message: 'First Admin created successfully',
            data: {
                id: createdAdmin._id,
                name: createdAdmin.name,
                email: createdAdmin.email,
                role: createdAdmin.role,
                societyId: createdAdmin.societyId
            }
        });

    } catch (error) {
        if (
            error.message === 'Admin already exists for this society' ||
            error.message === 'Society already has an Admin'
        ) {
            return res.status(409).json({
                success: false,
                message: error.message
            });
        }

        if (
            error.message === 'This email is already registered' ||
            error.message === 'This mobile number is already registered' ||
            error.message === 'Royal Heights society not found'
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);

    } finally {
        await session.endSession();
    }
};

module.exports = {
    createFirstAdmin
};
