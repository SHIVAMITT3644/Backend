
const Joi = require('joi');

const createAttendanceSchema = Joi.object({
    flatId: Joi.string()
        .hex()
        .length(24)
        .required(),

    staffId: Joi.string()
        .hex()
        .length(24)
        .required(),

    status: Joi.string()
        .valid('present', 'absent')
        .required()
}).unknown(false);

module.exports = {
    createAttendanceSchema
};
