import * as notificationModel from '../models/notificationModel.js';
import * as notificationService from '../services/notificationService.js';
import { validateNotificationInput } from '../validators/notificationValidator.js';

const getCurrentUserId = (req) => {
  if (!req.user) {
    return null;
  }

  return req.user.userID || req.user.id;
};

const requireUser = (req, res) => {
  const userId = getCurrentUserId(req);

  if (!userId) {
    res.status(401).send('Unauthorized');
    return null;
  }

  return userId;
};

export const index = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    const notifications = await notificationModel.getNotificationsByUser(userId);
    const unreadCount = await notificationModel.getUnreadNotificationCount(userId);

    res.render('notifications/index', {
      title: 'Smart Career Notifications',
      notifications,
      unreadCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to load notifications.'
    });
  }
};

export const create = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    const notificationData = {
      message: 'This is a test career notification.',
      type: 'general'
    };

    const validation = validateNotificationInput(notificationData);

    if (!validation.isValid) {
      return res.status(400).render('error', {
        title: 'Validation Error',
        message: validation.errors.join(' ')
      });
    }

    await notificationService.createGeneralNotification(userId, notificationData.message);
    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to create notification.'
    });
  }
};

export const createDeadlineDemo = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    await notificationService.createDeadlineNotification(
      userId,
      'Graduate Internship Application'
    );

    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to create deadline reminder.'
    });
  }
};

export const createInactivityDemo = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    await notificationService.createInactivityNotification(userId);
    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to create inactivity reminder.'
    });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    const notificationId = req.params.id;

    await notificationModel.markNotificationAsRead(notificationId, userId);
    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to update notification.'
    });
  }
};

export const remove = async (req, res) => {
  try {
    const userId = requireUser(req, res);
    if (!userId) return;

    const notificationId = req.params.id;

    await notificationModel.deleteNotification(notificationId, userId);
    res.redirect('/notifications');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Unable to delete notification.'
    });
  }
};