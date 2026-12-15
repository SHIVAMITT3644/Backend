
const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const createVehicleSchema = Joi.object({
    flatId: objectId.required(),

    vehicleType: Joi.string()
        .valid('Car', 'Bike', 'Scooter')
        .required(),

    vehicleNumber: Joi.string()
        .trim()
        .uppercase()
        .min(4)
        .max(20)
        .required(),

    brand: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    model: Joi.string()
        .trim()
        .min(1)
        .max(50)
        .required(),

    colour: Joi.string()
        .trim()
        .min(2)
        .max(30)
        .required()
});

const updateVehicleSchema = Joi.object({
    vehicleType: Joi.string()
        .valid('Car', 'Bike', 'Scooter'),

    vehicleNumber: Joi.string()
        .trim()
        .uppercase()
        .min(4)
        .max(20),

    brand: Joi.string()
        .trim()
        .min(2)
        .max(50),

    model: Joi.string()
        .trim()
        .min(1)
        .max(50),

    colour: Joi.string()
        .trim()
        .min(2)
        .max(30)
}).min(1);

module.exports = {
    createVehicleSchema,
    updateVehicleSchema
};
