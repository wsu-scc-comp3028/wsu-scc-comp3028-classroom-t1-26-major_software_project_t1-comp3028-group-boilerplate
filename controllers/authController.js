import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as userModel from '../models/userModel.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';

//Register a new user 
export const register = async (req, res) => {
    try {
        // Validate user input
        const { error, value} = registerSchema.validate(req.body, { abortEarly: false });
        if (error) {
            return res.status(400).render('auth/register', {
                title: 'Register', 
                errors: error.details.map(d => d.message), 
                old: req.body
            });
        }
        //Check if email already exists
        const existingUser = await userModel.findUserByEmail(value.email);
        if (existingUser) {
            return res.status(409).render('auth/register', {
                title: 'Register', 
                errors: ['Email is already in use'], 
                old: req.body
            });
        }

        //Hash the password 
        const passwordHash = await bcrypt.hash(value.password, 10); 

        //Save the new user to the database 
        const newUser = await userModel.createUser(
            value.email, 
            passwordHash, 
            value.role
        );

        //Redirect based on role 
        if (newUser.role === 'student'){
            return res.redirect('/profile/setup');
        } else {
            return res.redirect('/profile/students');
        }
    } catch (err) {
        console.error(err);
        res.status(500).render('error', {
            title: 'Error', 
            message: 'Something went wrong. Please try again.'
        });
    }
}; 

//Display the registration page 
export const showRegister = (req, res) => {
    res.render('auth/register', {
        title: 'Register', 
        errors: [], 
        old: {}
    });
}; 

//Login as an existing user 
export const login = async (req, res) => {
    try {
        //Validate the user input 
        const { error, value } = loginSchema.validate(req.body, {abortEarly: false});
        if (error) {
            return res.status(400).render('auth/login', {
                title: 'Login', 
                errors: error.details.map(d => d.message), 
                old: req.body
            });
        }

        //Check if user exists
        const user = await userModel.findUserByEmail(value.email); 
        if (!user) {
            return res.status(401).render('auth/login', {
                title: 'Login', 
                errors: ['Invalid email or password'], 
                old: req.body
            });
        }

        //Check if password is correct 
        const validPassword = await bcrypt.compare(value.password, user.passwordhash); 
        if (!validPassword) {
            return res.status(401).render('auth/login', {
                title: 'Login', 
                errors: ['Invalid email or password'],
                old: req.body
            });
        }

        //Generate JWT token 
        const token = jwt.sign(
            { userID: user.userid, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '24h' }
        );

        //Save token in cookie and redirect 
        res.cookie('token', token, { 
            httpOnly: true,
            sameSite: 'lax'
        });
        if (user.role === 'student'){
            return res.redirect('/profile/dashboard');
        } else {
            return res.redirect('/profile/students');
        }
    } catch (err) {
        console.error(err); 
        res.status(500).render('error', {
        title: 'Error', 
        message: 'Something went wrong. Please try again.'
        });
    }
};

//Display the login page 
export const showLogin = (req, res) => {
    res.render('auth/login', {
        title: 'Login', 
        errors: [], 
        old: {}
    });
};

//Logout 
export const logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/auth/login');
};