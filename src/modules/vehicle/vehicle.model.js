
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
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

        vehicleType: {
            type: String,
            enum: ['Car', 'Bike', 'Scooter'],
            required: true
        },

        vehicleNumber: {
            type: String,
            required: true,
            trim: true,
            uppercase: true,
            maxlength: 20
        },

        brand: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50
        },

        model: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50
        },

        colour: {
            type: String,
            required: true,
            trim: true,
            maxlength: 30
        }
    },
    {
        timestamps: true
    }
);

// A vehicle number must be unique within a society.
vehicleSchema.index(
    { societyId: 1, vehicleNumber: 1 },
    { unique: true }
);

// Find vehicles belonging to a flat.
vehicleSchema.index({
    societyId: 1,
    flatId: 1
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

module.exports = Vehicle;
