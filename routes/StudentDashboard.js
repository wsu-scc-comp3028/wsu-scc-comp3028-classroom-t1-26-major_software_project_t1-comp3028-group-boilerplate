import express from 'express';
import * as student from '../controllers/StudentController.js';

const router = express.Router()

// Below are all the routes for the student dashboard
router.get('/', student.StudentDashboard);

export default router;


