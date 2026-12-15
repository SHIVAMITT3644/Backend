
const Joi = require('joi');

const createSocietySchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),

    address: Joi.string().trim().min(5).max(250).required(),

    city: Joi.string().trim().min(2).max(100).required(),

    pincode: Joi.string()
        .pattern(/^[0-9]{6}$/)
        .required()
        .messages({
            'string.pattern.base': 'Pincode must contain exactly 6 digits'
        }),

    registrationNumber: Joi.string().trim().min(3).max(50).required()
});

const updateSocietySchema = Joi.object({
    name: Joi.string().trim().min(2).max(100),

    address: Joi.string().trim().min(5).max(250),

    city: Joi.string().trim().min(2).max(100),

    pincode: Joi.string().pattern(/^[0-9]{6}$/),

    registrationNumber: Joi.string().trim().min(3).max(50)
}).min(1);

module.exports = {
    createSocietySchema,
    updateSocietySchema
};
