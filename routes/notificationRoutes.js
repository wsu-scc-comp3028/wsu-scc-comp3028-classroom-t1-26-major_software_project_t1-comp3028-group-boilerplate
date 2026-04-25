import express from 'express';
import * as notificationController from '../controllers/notificationController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, notificationController.index);

router.post('/create', authMiddleware, notificationController.create);
router.post('/deadline-demo', authMiddleware, notificationController.createDeadlineDemo);
router.post('/inactivity-demo', authMiddleware, notificationController.createInactivityDemo);

router.post('/read/:id', authMiddleware, notificationController.markAsRead);
router.post('/delete/:id', authMiddleware, notificationController.remove);

export default router;