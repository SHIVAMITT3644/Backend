
const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const createDomesticStaffSchema = Joi.object({
    flatId: objectId.required(),

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
        .required(),

    workType: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    joinedAt: Joi.date()
        .iso()
        .max('now')
        .optional()
});

const updateDomesticStaffSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/),

    workType: Joi.string()
        .trim()
        .min(2)
        .max(50),

    joinedAt: Joi.date()
        .iso()
        .max('now')
}).min(1);

module.exports = {
    createDomesticStaffSchema,
    updateDomesticStaffSchema
};
