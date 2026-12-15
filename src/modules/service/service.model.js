
const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
    {
        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50
        },

        description: {
            type: String,
            trim: true,
            maxlength: 150
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate category names within the same society.
serviceSchema.index(
    { societyId: 1, name: 1 },
    { unique: true }
);

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;
