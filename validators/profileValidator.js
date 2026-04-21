import Joi from 'joi'; 

export const profileSchema = Joi.object({
    firstName: Joi.string().min(2).max(100).required(), 
    lastName: Joi.string().min(2).max(100).required(), 
    degreeProgram: Joi.string().min(2).max(255).required(), 
    yearOfStudy: Joi.number().integer().min(1).max(10).required(), 
    bio: Joi.string().max(500).optional().allow(''), 
    socialURL: Joi.string().uri().optional().allow(''),
});