
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        mobileNumber: {
            type: String,
            required: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        role: {
            type: String,
            enum: ['admin', 'flatOwner', 'guard'],
            required: true
        },

        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        // Guard-specific fields
        employeeId: {
            type: String,
            trim: true,
            uppercase: true,
            default: null
        },

        shiftTime: {
            type: String,
            trim: true,
            default: null
        },

        experienceYears: {
            type: Number,
            min: 0,
            default: null
        },

        address: {
            type: String,
            trim: true,
            maxlength: 300,
            default: null
        },

        joinedAt: {
            type: Date,
            default: Date.now
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

// Unique email within each society
userSchema.index(
    { email: 1 },
    { unique: true }
);

// Unique mobile number within each society
userSchema.index(
    { societyId: 1, mobileNumber: 1 },
    { unique: true }
);

// Only one admin allowed per society
userSchema.index(
    { societyId: 1, role: 1 },
    {
        unique: true,
        partialFilterExpression: {
            role: 'admin'
        }
    }
);

// Unique employee ID within each society
userSchema.index(
    { societyId: 1, employeeId: 1 },
    {
        unique: true,
        partialFilterExpression: {
            employeeId: { $type: 'string' }
        }
    }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
