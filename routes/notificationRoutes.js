import express from 'express';
import * as notificationController from '../controllers/notificationController.js';

const router = express.Router();

router.get('/', notificationController.index);

router.post('/create', notificationController.create);
router.post('/deadline-demo', notificationController.createDeadlineDemo);
router.post('/inactivity-demo', notificationController.createInactivityDemo);

router.post('/read/:id', notificationController.markAsRead);
router.post('/delete/:id', notificationController.remove);

export default router;