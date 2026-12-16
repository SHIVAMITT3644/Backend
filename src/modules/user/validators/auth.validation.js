
const Joi = require('joi');

const loginSchema = Joi.object({
    email: Joi.string()
        .trim()
        .email()
        .lowercase()
        .required(),

    password: Joi.string()
        .required()
}).unknown(false);

module.exports = {
    loginSchema
};
