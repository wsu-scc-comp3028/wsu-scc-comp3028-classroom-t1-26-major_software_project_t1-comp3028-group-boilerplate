import express from 'express';
import notificationService from '../services/notificationService.js';

const router = express.Router();

router.get('/notifications/:userId', (req, res) => {
  const userId = req.params.userId;
  const userNotifications = notificationService.getNotificationsByUser(userId);

  res.status(200).json({
    success: true,
    count: userNotifications.length,
    data: userNotifications
  });
});

export default router;