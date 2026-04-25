import express from 'express';
import * as profile from '../controllers/profile.js';
import { requireAuth, requireStudent } from '../middleware/auth.js';

export const profileRouter = express.Router();

profileRouter.use(requireAuth);
profileRouter.use(requireStudent);

profileRouter.get('/', profile.getMyProfile);
profileRouter.get('/create', profile.getCreateProfile);
profileRouter.post('/create', profile.createProfile);
profileRouter.get('/edit', profile.getEditProfile);
profileRouter.post('/edit', profile.updateProfile);
profileRouter.post('/delete', profile.deleteProfile);