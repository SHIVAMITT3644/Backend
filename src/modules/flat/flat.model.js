
const mongoose = require('mongoose');

const flatSchema = new mongoose.Schema(
    {
        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        blockNumber: {
            type: String,
            required: true,
            trim: true,
            match: /^[0-9]{2}$/
        },

        flatNumber: {
            type: String,
            required: true,
            trim: true,
            match: /^[0-9]{3}$/
        },

        bhkType: {
            type: String,
            required: true,
            enum: ['1BHK', '2BHK', '3BHK', '4BHK']
        },

        status: {
            type: String,
            enum: ['vacant', 'occupied'],
            default: 'vacant'
        }
    },
    {
        timestamps: true
    }
);

// Block + Flat number must be unique within a society.
flatSchema.index(
    {
        societyId: 1,
        blockNumber: 1,
        flatNumber: 1
    },
    {
        unique: true
    }
);

const Flat = mongoose.model('Flat', flatSchema);

module.exports = Flat;
