import express from 'express';
import * as notificationController from '../controllers/notificationController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, notificationController.index);
router.get('/create', authMiddleware, notificationController.create);
router.get('/delete/:id', authMiddleware, notificationController.remove);

export default router;