import express from 'express';
import * as notificationController from '../controllers/notificationController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, notificationController.index);

// Basic notification
router.get('/create', authMiddleware, notificationController.create);

// Career nudge demo routes
router.get('/deadline-demo', authMiddleware, notificationController.createDeadlineDemo);
router.get('/inactivity-demo', authMiddleware, notificationController.createInactivityDemo);

// Actions
router.get('/read/:id', authMiddleware, notificationController.markAsRead);
router.get('/delete/:id', authMiddleware, notificationController.remove);

export default router;