
const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema(
    {
        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 150
        },

        content: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: ['active', 'closed'],
            default: 'active'
        },

        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        }
    },
    {
        timestamps: true
    }
);

// Index for society-based announcement filtering and sorting
announcementSchema.index({
    societyId: 1,
    status: 1,
    createdAt: -1
});

const Announcement = mongoose.model(
    'Announcement',
    announcementSchema
);

module.exports = Announcement;
