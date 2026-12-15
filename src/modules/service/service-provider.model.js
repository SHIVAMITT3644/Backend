
const mongoose = require('mongoose');

const serviceProviderSchema = new mongoose.Schema(
    {
        societyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Society',
            required: true
        },

        personName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        contactNumber: {
            type: String,
            required: true,
            trim: true
        },

        services: [
            {
                serviceId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Service',
                    required: true
                },

                serviceTitle: {
                    type: String,
                    required: true,
                    trim: true,
                    maxlength: 100
                },

                serviceDescription: {
                    type: String,
                    required: true,
                    trim: true,
                    validate: {
                        validator: function (value) {
                            return value.split(/\s+/).filter(Boolean).length <= 20;
                        },
                        message: 'Service description cannot exceed 20 words'
                    }
                },

                basePrice: {
                    type: Number,
                    required: true,
                    min: 0
                }
            }
        ],

        overallRating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },

        numberOfReviews: {
            type: Number,
            default: 0,
            min: 0
        },

        ratings: [
            {
                flatId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Flat',
                    required: true
                },

                rating: {
                    type: Number,
                    required: true,
                    min: 1,
                    max: 5
                },

                review: {
                    type: String,
                    trim: true,
                    maxlength: 500
                },

                createdAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

serviceProviderSchema.index({ societyId: 1, personName: 1 });

const ServiceProvider = mongoose.model(
    'ServiceProvider',
    serviceProviderSchema
);

module.exports = ServiceProvider;
