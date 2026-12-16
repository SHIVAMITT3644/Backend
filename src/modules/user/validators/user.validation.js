
const Joi = require('joi');

// Create Flat Owner or Guard
const createUserSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    email: Joi.string()
        .trim()
        .email()
        .lowercase()
        .required(),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
        .required(),

    password: Joi.string()
        .min(8)
        .required(),

    role: Joi.string()
        .valid('flatOwner', 'guard')
        .required(),

    // Guard-specific fields
    employeeId: Joi.when('role', {
        is: 'guard',
        then: Joi.string().trim().uppercase().required(),
        otherwise: Joi.forbidden()
    }),

    shiftTime: Joi.when('role', {
        is: 'guard',
        then: Joi.string().trim().required(),
        otherwise: Joi.forbidden()
    }),

    experienceYears: Joi.when('role', {
        is: 'guard',
        then: Joi.number().min(0).required(),
        otherwise: Joi.forbidden()
    }),

    address: Joi.when('role', {
        is: 'guard',
        then: Joi.string().trim().max(300).required(),
        otherwise: Joi.forbidden()
    }),

    joinedAt: Joi.when('role', {
        is: 'guard',
        then: Joi.date().required(),
        otherwise: Joi.forbidden()
    })
}).unknown(false);


// Update user
const updateUserSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100),

    email: Joi.string()
        .trim()
        .email()
        .lowercase(),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
}).min(1).unknown(false);


module.exports = {
    createUserSchema,
    updateUserSchema
};
