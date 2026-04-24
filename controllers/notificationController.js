import * as notificationModel from '../models/notificationModel.js';

// Show notifications
export const index = async (req, res) => {
  try {
    const userId = req.user?.userID || 1; // temporary fallback
    const notifications = await notificationModel.getNotificationsByUser(userId);

    res.render('notifications/index', {
      title: 'Notifications',
      notifications
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading notifications");
  }
};

// Create notification
export const create = async (req, res) => {
  try {
    const userId = req.user?.userID || 1;

    await notificationModel.createNotification(
      userId,
      "This is a test notification"
    );

    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating notification");
  }
};

// Delete notification
export const remove = async (req, res) => {
  try {
    const id = req.params.id;

    await notificationModel.deleteNotification(id);

    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting notification");
  }
};