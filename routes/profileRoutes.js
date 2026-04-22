import express from 'express';
import * as profileController from '../controllers/profileController.js';
import authMiddleware, { requireRole } from '../middleware/authMiddleware.js';
import { uploadPhoto } from '../middleware/uploadMiddleware.js';
import { profile } from 'node:console';

const router = express.Router();

//All routes here can only be used for logged in user 
router.use(authMiddleware);

//Student only routes 
router.get('/setup', requireRole(['student']), profileController.showSetup);
router.post('/setup', requireRole(['student']), profileController.setup);
router.get('/dashboard', requireRole(['student']), profileController.dashboard);
router.get('/edit', requireRole(['student']), profileController.showEdit);
router.post('/edit', requireRole(['student']), profileController.edit);
router.post('/photo', requireRole(['student']), uploadPhoto, profileController.uploadPhoto);
router.post('/delete', requireRole(['student']), profileController.deleteAccount);

//Mentor and advisor only routes 
router.get('/students', requireRole(['mentor', 'advisor']), profileController.viewStudents);

export default router;


