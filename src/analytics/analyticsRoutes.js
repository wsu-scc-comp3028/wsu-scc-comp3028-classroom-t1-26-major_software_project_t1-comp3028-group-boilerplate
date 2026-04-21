import express from 'express';
import { dashboard } from '../analytics/analyticsController.js';
import { logActivityForm, logActivity } from '../analytics/activityController.js';
import { cohortView, studentDetail } from '../analytics/cohortController.js';

export const analyticsRouter = express.Router();

// REQ-001: Skill Progress Dashboard
analyticsRouter.get('/dashboard', dashboard);

// REQ-002: Log Activity (event-driven skill update)
analyticsRouter.get('/log-activity', logActivityForm);
analyticsRouter.post('/log-activity', logActivity);

// REQ-003: Advisor Cohort View
analyticsRouter.get('/cohort', cohortView);
analyticsRouter.get('/cohort/:studentId', studentDetail);