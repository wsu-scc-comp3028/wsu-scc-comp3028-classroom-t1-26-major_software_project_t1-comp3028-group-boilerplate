import express from 'express';
import { getDashboardData } from '../services/dashboardService.js';

export const dashboardRouter = express.Router();

dashboardRouter.get('/dashboard/:userId', (req, res) => {
  const userId = req.params.userId;
  const dashboardData = getDashboardData(userId);

  if (!dashboardData.user) {
    return res.status(404).send('User not found');
  }

  res.render('dashboard', {
    title: 'Dashboard',
    user: dashboardData.user,
    activities: dashboardData.activities,
    skills: dashboardData.skills,
    readiness: dashboardData.readiness
  });
});