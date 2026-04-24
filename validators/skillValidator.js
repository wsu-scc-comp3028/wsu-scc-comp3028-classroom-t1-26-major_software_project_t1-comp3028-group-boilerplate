import Joi from 'joi';

export const skillSchema = Joi.object({
    skillName: Joi.string().min(2).max(100).required(), 
    category: Joi.string().valid('technical', 'soft').required(), 
    proficiency: Joi.string().valid('beginner', 'intermediate', 'advanced').required()
});