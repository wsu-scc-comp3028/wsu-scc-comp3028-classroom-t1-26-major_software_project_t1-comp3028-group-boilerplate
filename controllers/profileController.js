import * as profileModel from '../models/profileModel.js';
import { profileSchema } from '../validators/profileValidator.js';
import { EventEmitter } from 'events';

const profileEmitter = new EventEmitter(); 

//Display profile setup page 
export const showSetup = (req, res) => {
    res.render('profile/setup', {
        title: 'Setup Profile', 
        errors: [], 
        old: {}
    });
};

//Handle profile setup form submission 
export const setup = async (req, res) => {
    try {
        //Validate the input 
        const { error, value } = profileSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return res.status(400).render('profile/setup', {
                title: 'Setup Profile', 
                errors: error.details.map(d => d.message), 
                old: req.body
            });
        }

        //Create the profile 
        const profile = await profileModel.createProfile(
            req.user.userID, 
            value.firstName, 
            value.lastName, 
            value.degreeProgram, 
            value.yearOfStudy, 
            value.bio, 
            value.socialURL
        );

        //Emit profile_updated event 
        profileEmitter.emit('profile_updated', profile);

        //Redirect user back to dashboard 
        return res.redirect('/profile/dashboard');

    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Display profile dashboard 
export const dashboard = async (req, res) => {
    try {
        const profile = await profileModel.getProfileByUserID(req.user.userID);
        if (!profile) {
            return res.redirect('/profile/setup');
        }

        res.render('/profile/dashboard', {
            title: 'Dashboard', 
            profile, 
            user: req.user
        });

    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Display edit profile page 
export const showEdit = async (req, res) => {
    try {
        const profile = await profileModel.getProfileByUserID(req.user.userID);
        res.render('profile/edit', {
            title: 'Edit Profile', 
            profile, 
            errors: [], 
            old: {}
        });
    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};


//Handle edit profile form submission 
export const edit = async (req, res) => {
    try {
        //Validate user input 
        const { error, value } = profileSchema.validate(req.body, { abortEarly: false });
        if (error) {
            const profile = await profileModel.getProfileByUserID(req.user.userID); 
            return res.status(400).render('profile/edit', {
                title: 'Edit Profile', 
                errors: error.details.map(d => d.message), 
                profile, 
                old: req.body
            });
        }

        //Get the profile 
        const profile = await profileModel.getProfileByUserID(req.user.userID);

        //Update the profile 
        const updatedProfile = await profileModel.updateProfile(
            profile.profileid, 
            value.firstName, 
            value.lastName, 
            value.degreeProgram, 
            value.yearOfStudy, 
            value.bio, 
            value.socialURL
        );

        //Emit profile_updated event 
        profileEmitter.emit('profile_updated', updatedProfile); 

        //Redirect to dashboard 
        return res.redirect('/profile/dashboard');

    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

// Handle profile photo upload 
export const uploadPhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).redirect('/profile/edit');
        }

        const profile = await profileModel.getProfileByUserID(req.user.userID);
        await profileModel.updateProfilePhoto(
            profile.profileid, 
            req.file.filename
        );
        
        return res.redirect('/profile/dashboard');

    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Handle account deletion 
export const deleteAccount = async (req, res) => {
    try {
        await profileModel.deleteProfile(req.user.userID);
        res.clearCookie('token');
        return res.redirect('/auth/register');
    } catch (err){
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};

//Display all student profiles (for mentors and advisors)
export const viewStudents = async (req, res) => {
    try {
        const students = await profileModel.getAllStudentProfiles(); 
        res.render('profile/students', {
            title: 'Student Profiles', 
            students
        });
    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
};