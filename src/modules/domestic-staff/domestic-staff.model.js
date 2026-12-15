
const mongoose = require('mongoose');

const domesticStaffSchema = new mongoose.Schema(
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

        mobileNumber: {
            type: String,
            required: true,
            trim: true,
            match: /^[0-9]{10,15}$/
        },

        workType: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50
        },

        joinedAt: {
            type: Date,
            required: true,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// Find staff members belonging to a flat.
domesticStaffSchema.index({
    societyId: 1,
    flatId: 1
});

const DomesticStaff = mongoose.model(
    'DomesticStaff',
    domesticStaffSchema
);

module.exports = DomesticStaff;
