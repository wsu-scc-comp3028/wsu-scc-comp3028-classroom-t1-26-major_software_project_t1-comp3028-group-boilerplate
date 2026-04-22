import express from 'express';
import * as updateProfile from '../controllers/updateProfile.js';

export const updateProfileRouter = express.Router();

updateProfileRouter.get('/update-profile', updateProfile.showUpdateProfilePage);
updateProfileRouter.post('/update-profile', updateProfile.updateProfile);