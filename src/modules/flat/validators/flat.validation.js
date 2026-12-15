
const Joi = require('joi');

const objectId = Joi.string()
    .hex()
    .length(24);

const createFlatSchema = Joi.object({
    blockNumber: Joi.string()
        .pattern(/^[0-9]{2}$/)
        .required(),

    flatNumber: Joi.string()
        .pattern(/^[0-9]{3}$/)
        .required(),

    bhkType: Joi.string()
        .valid('1BHK', '2BHK', '3BHK', '4BHK')
        .required()
});

const updateFlatSchema = Joi.object({
    blockNumber: Joi.string()
        .pattern(/^[0-9]{2}$/),

    flatNumber: Joi.string()
        .pattern(/^[0-9]{3}$/),

    bhkType: Joi.string()
        .valid('1BHK', '2BHK', '3BHK', '4BHK')
}).min(1);

const assignFlatSchema = Joi.object({
    ownerId: objectId.required()
});

const flatParamsSchema = Joi.object({
    id: objectId.required()
});

module.exports = {
    createFlatSchema,
    updateFlatSchema,
    assignFlatSchema,
    flatParamsSchema
};
