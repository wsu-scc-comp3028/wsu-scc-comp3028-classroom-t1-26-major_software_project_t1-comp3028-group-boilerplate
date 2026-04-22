import express from 'express';
import * as userAchievement from '../controllers/userAchievement.js';

export const userAchievementRouter = express.Router();

userAchievementRouter.get('/achievement', userAchievement.showAchievementPage);
userAchievementRouter.post('/achievement', userAchievement.uploadAchievement);