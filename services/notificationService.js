import * as notificationModel from '../models/notificationModel.js';

export const createGeneralNotification = async (userId, message) => {
  return await notificationModel.createNotification(userId, message, 'general');
};

export const createSkillNotification = async (userId, skillName) => {
  const message = `New skill added to your profile: ${skillName}`;
  return await notificationModel.createNotification(userId, message, 'skill');
};

export const createDeadlineNotification = async (userId, opportunityTitle) => {
  const message = `Reminder: The deadline for ${opportunityTitle} is coming soon.`;
  return await notificationModel.createNotification(userId, message, 'deadline');
};

export const createInactivityNotification = async (userId) => {
  const message = 'You have not been active recently. Check your career progress and stay updated.';
  return await notificationModel.createNotification(userId, message, 'inactivity');
};

export const createSkillGapNotification = async (userId, skillName) => {
  const message = `Suggested improvement: Consider developing your ${skillName} skill.`;
  return await notificationModel.createNotification(userId, message, 'skill_gap');
};