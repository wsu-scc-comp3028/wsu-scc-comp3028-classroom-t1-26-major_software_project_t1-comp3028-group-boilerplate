import { NOTIFICATION_TYPES, NOTIFICATION_STATUS } from '../constants/notificationConstants.js';
const allowedTypes = ['general', 'skill', 'deadline', 'inactivity', 'skill_gap'];
const allowedStatuses = ['read', 'unread'];

export const validateNotificationInput = ({ message, type = 'general' }) => {
  const errors = [];

  if (!message || message.trim().length === 0) {
    errors.push('Notification message is required.');
  }

  if (message && message.length > 255) {
    errors.push('Notification message must be less than 255 characters.');
  }

  if (!allowedTypes.includes(type)) {
    errors.push('Invalid notification type.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateNotificationStatus = (status) => {
  return allowedStatuses.includes(status);
};