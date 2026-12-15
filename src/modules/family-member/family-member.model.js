
const mongoose = require('mongoose');

const familyMemberSchema = new mongoose.Schema(
    {
        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        flatId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Flat',
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        relationWithOwner: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50
        },

        dateOfBirth: {
            type: Date,
            required: true
        },

        gender: {
            type: String,
            enum: ['male', 'female', 'other'],
            required: true
        },

        mobileNumber: {
            type: String,
            trim: true,
            match: /^[0-9]{10,15}$/,
            default: null
        }
    },
    {
        timestamps: true
    }
);

familyMemberSchema.index({
    societyId: 1,
    flatId: 1
});

const FamilyMember = mongoose.model(
    'FamilyMember',
    familyMemberSchema
);

module.exports = FamilyMember;
