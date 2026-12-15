
const Joi = require('joi');

// Common MongoDB ObjectId validation
const objectId = Joi.string().pattern(/^[0-9a-fA-F]{24}$/).messages({
    'string.pattern.base': 'Invalid MongoDB ID'
});

// Create announcement validation
const createAnnouncementSchema = Joi.object({
    societyId: objectId.required(),

    title: Joi.string()
        .trim()
        .min(3)
        .max(150)
        .required(),

    content: Joi.string()
        .trim()
        .min(5)
        .required(),

    status: Joi.string()
        .valid('active', 'closed')
        .default('active'),

    priority: Joi.string()
        .valid('low', 'medium', 'high')
        .default('medium')
});

// Update announcement validation
const updateAnnouncementSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(150),

    content: Joi.string()
        .trim()
        .min(5),

    status: Joi.string()
        .valid('active', 'closed'),

    priority: Joi.string()
        .valid('low', 'medium', 'high')
}).min(1);

// Validate announcement ID and society ID
const announcementParamsSchema = Joi.object({
    id: objectId.required()
});

const societyQuerySchema = Joi.object({
    societyId: objectId.required(),
    status: Joi.string().valid('active', 'closed')
});

module.exports = {
    createAnnouncementSchema,
    updateAnnouncementSchema,
    announcementParamsSchema,
    societyQuerySchema
};
