import express from 'express';
import * as userSkills from '../controllers/userSkills.js';

export const userSkillsRouter = express.Router();

userSkillsRouter.get('/skills', userSkills.showSkillsPage);
userSkillsRouter.post('/skills', userSkills.addSkill);