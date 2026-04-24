import * as skillModel from '../models/skillModel.js'; 
import * as profileModel from '../models/profileModel.js';
import { skillSchema } from '../validators/skillValidator.js';
import { EventEmitter } from 'events';

const skillEmitter = new EventEmitter();

//Display all skills 
export const index = async (req, res) => {
    try {
        const profile = await profileModel.getProfileByUserID(req.user.userID);
        const skills = await skillModel.getSkillsByProfileID(profile.profileid);
        res.render('skills/index', {
            title: 'My Skills', 
            skills, 
            profile
        });
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Display add skill page 
export const showAdd = (req, res) => {
    res.render('skills/add', {
        title: 'Add Skill', 
        errors: [], 
        old: {}, 
        skill: null
    });
};

//Handle add skill form submission 
export const add = async (req, res) => {
    try {
        //Validate user input 
        const {error, value} = skillSchema.validate(req.body, { abortEarly: false });
        if(error) {
            return res.status(400).render('skills/add', {
                title: 'Add Skill', 
                errors: error.details.map(d => d.message), 
                old: req.body, 
                skill: null
            });
        }

        //Get the profile 
        const profile = await profileModel.getProfileByUserID(req.user.userID);

        //Create the skill
        const skill = await skillModel.createSkill(
            profile.profileid, 
            value.skillName, 
            value.category, 
            value.proficiency
        );

        //Emit skill_added event 
        skillEmitter.emit('skill_added', skill);

        //Redirect to skills page 
        return res.redirect('/skills');

    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Display edit skill page 
export const showEdit = async (req, res) => {
    try{
        const skill = await skillModel.getSkillsByID(req.params.skillID);
        res.render('skills/add', {
            title: 'Edit Skill', 
            errors: [], 
            old: {}, 
            skill
        });
    } catch (err) {
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Handle edit skill form submission 
export const edit = async (req, res) => {
    try{
        //Validate the input 
        const { error, value } = skillSchema.validate(req.body, { abortEarly: false });
        if(error) {
            const skill = await skillModel.getSkillsByID(req.params.skillID); 
            return res.status(400).render('skills/add', {
                title: 'Edit Skill', 
                erros: error.details.map(d => d.message), 
                old: req.body, 
                skill
            });
        }

        //Update the skill 
        await skillModel.updateSkill(
            req.params.skillID, 
            value.skillName, 
            value.category, 
            value.proficiency
        );
        
        //redirect user back to skills page 
        return res.redirect('/skills');

    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Handle delete skill 
export const deleteSkill = async (req, res) => {
    try {
        await skillModel.deleteSkill(req.params.skillID);
        return res.redirect('/skills');
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};