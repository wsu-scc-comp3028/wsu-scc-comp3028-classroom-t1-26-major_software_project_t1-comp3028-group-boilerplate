import express from 'express';
import * as advisor from '../controllers/AdvisorController.js';

const router = express.Router()

// Below are all the routes for the career advisor dashboard
router.get('/', advisor.CareerDashboard);

export default router;


