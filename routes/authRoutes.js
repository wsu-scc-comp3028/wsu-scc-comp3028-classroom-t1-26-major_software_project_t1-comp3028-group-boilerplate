import express from 'express';
import * as authController from '../controllers/authController.js';

const router = express.Router();

//Display the registration page 
router.get('/register', authController.showRegister);

//Handle the registration form submission 
router.post('/register', authController.register);

//Display the login page 
router.get('/login', authController.showLogin);

//Handle the login form submission 
router.post('/login', authController.login);

//Handle logout
router.get('/logout', authController.logout);


export default router;