import express from 'express';
import {
  getAnalyticsDashboard,
  getAnalyticsApi
} from '../controllers/analyticsController.js';

export const analyticsRouter = express.Router();

analyticsRouter.get('/', getAnalyticsDashboard);
analyticsRouter.get('/api', getAnalyticsApi);