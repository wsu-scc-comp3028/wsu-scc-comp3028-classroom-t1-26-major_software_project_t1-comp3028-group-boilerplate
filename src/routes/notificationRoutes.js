import express from 'express';

// Import the notification service, which contains the notification logic/data

import notificationService from '../services/notificationService.js';

// Create a router object to store notification routes
const router = express.Router();

// GET route to retrieve notifications for a specific user
router.get('/notifications/:userId', (req, res) => {
    // Get the userId from the URL parameter
  const userId = req.params.userId;


  // Call the service function to get notifications for this user
  const userNotifications = notificationService.getNotificationsByUser(userId);

    // Send a successful JSON response back to the client
  res.status(200).json({
    success: true,
    count: userNotifications.length,
    data: userNotifications
  });
});

router.patch('/notifications/:id/read', (req, res) => {
  const id = Number(req.params.id);

  const notification = notificationService.markAsRead(id);

  if (!notification) {
    return res.status(404).json({ success: false, message: "Notification not found" });
  }

  res.json({ success: true, data: notification });
});

// Export the router so app.js can use it

export default router;