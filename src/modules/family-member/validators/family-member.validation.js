
const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const createFamilyMemberSchema = Joi.object({
    flatId: objectId.required(),

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    relationWithOwner: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    dateOfBirth: Joi.date()
        .iso()
        .less('now')
        .required(),

    gender: Joi.string()
        .valid('male', 'female', 'other')
        .required(),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
        .allow('', null)
        .optional()
});

const updateFamilyMemberSchema = Joi.object({
    name: Joi.string()
        .trim()
        .min(2)
        .max(100),

    relationWithOwner: Joi.string()
        .trim()
        .min(2)
        .max(50),

    dateOfBirth: Joi.date()
        .iso()
        .less('now'),

    gender: Joi.string()
        .valid('male', 'female', 'other'),

    mobileNumber: Joi.string()
        .pattern(/^[0-9]{10,15}$/)
        .allow('', null)
}).min(1);

const familyMemberParamsSchema = Joi.object({
    id: objectId.required()
});

const flatParamsSchema = Joi.object({
    flatId: objectId.required()
});

module.exports = {
    createFamilyMemberSchema,
    updateFamilyMemberSchema,
    familyMemberParamsSchema,
    flatParamsSchema
};
