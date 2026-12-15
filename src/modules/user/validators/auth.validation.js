
const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const registerSchema = Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),

    email: Joi.string().trim().email().lowercase().required(),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
        .required(),

    password: Joi.string()
        .min(8)
        .max(128)
        .required(),

    role: Joi.string()
        .valid('admin', 'flatOwner', 'guard')
        .required(),

    societyId: objectId.required()
});

const loginSchema = Joi.object({
    email: Joi.string().trim().email().lowercase().required(),

    password: Joi.string()
        .required(),

    societyId: objectId.required()
});

module.exports = {
    registerSchema,
    loginSchema
};
