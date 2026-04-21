import express from 'express';
import * as userRegistration from '../controllers/userRegistration.js';

export const userRegistrationRouter = express.Router();

userRegistrationRouter.get('/register', userRegistration.showRegisterPage);
userRegistrationRouter.post('/register', userRegistration.registerUser);