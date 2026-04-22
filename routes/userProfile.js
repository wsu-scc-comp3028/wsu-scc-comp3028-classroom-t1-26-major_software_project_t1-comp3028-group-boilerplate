import express from 'express';
import * as userProfile from '../controllers/userProfile.js';

export const userProfileRouter = express.Router();

userProfileRouter.get('/profile', userProfile.showProfilePage);
userProfileRouter.post('/profile', userProfile.createProfile);