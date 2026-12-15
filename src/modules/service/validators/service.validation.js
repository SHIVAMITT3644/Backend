
const Joi = require('joi');

const objectId = Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .messages({
        'string.pattern.base': 'Invalid MongoDB ID'
    });

// Create service category
const createServiceSchema = Joi.object({
    societyId: objectId.required(),
    name: Joi.string().trim().min(2).max(50).required(),
    description: Joi.string().trim().max(150).allow('')
});

// Update service category
const updateServiceSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50),
    description: Joi.string().trim().max(150).allow('')
}).min(1);

// Create service provider
const createProviderSchema = Joi.object({
    societyId: objectId.required(),

    personName: Joi.string().trim().min(2).max(100).required(),

    contactNumber: Joi.string()
        .trim()
        .pattern(/^[0-9]{10,15}$/)
        .required(),

    services: Joi.array()
        .items(
            Joi.object({
                serviceId: objectId.required(),
                serviceTitle: Joi.string().trim().max(100).required(),
                serviceDescription: Joi.string()
                    .trim()
                    .required()
                    .custom((value, helpers) => {
                        const wordCount = value.split(/\s+/).filter(Boolean).length;

                        if (wordCount > 20) {
                            return helpers.error('string.maxWords');
                        }

                        return value;
                    })
                    .messages({
                        'string.maxWords': 'Description cannot exceed 20 words'
                    }),
                basePrice: Joi.number().min(0).required()
            })
        )
        .min(1)
        .required()
});

// Update service provider
const updateProviderSchema = Joi.object({
    personName: Joi.string().trim().min(2).max(100),

    contactNumber: Joi.string()
        .trim()
        .pattern(/^[0-9]{10,15}$/),

    services: Joi.array()
        .items(
            Joi.object({
                serviceId: objectId.required(),
                serviceTitle: Joi.string().trim().max(100).required(),
                serviceDescription: Joi.string()
                    .trim()
                    .required()
                    .custom((value, helpers) => {
                        const wordCount = value.split(/\s+/).filter(Boolean).length;

                        if (wordCount > 20) {
                            return helpers.error('string.maxWords');
                        }

                        return value;
                    })
                    .messages({
                        'string.maxWords': 'Description cannot exceed 20 words'
                    }),
                basePrice: Joi.number().min(0).required()
            })
        )
        .min(1)
}).min(1);

// Add provider rating
const addRatingSchema = Joi.object({
    societyId: objectId.required(),
    flatId: objectId.required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    review: Joi.string().trim().max(500).allow('')
});

// Query and parameter validation
const societyQuerySchema = Joi.object({
    societyId: objectId.required()
});

const providerParamsSchema = Joi.object({
    id: objectId.required()
});

const serviceParamsSchema = Joi.object({
    id: objectId.required()
});

const providerRatingSchema = Joi.object({
    societyId: objectId.required(),
    flatId: objectId.required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    review: Joi.string().trim().max(500).allow('')
});

module.exports = {
    createServiceSchema,
    updateServiceSchema,
    createProviderSchema,
    updateProviderSchema,
    addRatingSchema,
    societyQuerySchema,
    providerParamsSchema,
    serviceParamsSchema,
    providerRatingSchema
};
