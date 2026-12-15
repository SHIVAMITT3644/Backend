
const Joi = require('joi');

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
}).min(1);

module.exports = {
    updateUserSchema
};
