import sql from '../database/db.js';

export const getNotificationsByUser = async (userId) => {
  return await sql`
    SELECT * FROM notifications
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
  `;
};

export const createNotification = async (userId, message, type = 'general') => {
  return await sql`
    INSERT INTO notifications (user_id, message, type, status)
    VALUES (${userId}, ${message}, ${type}, 'unread')
    RETURNING *
  `;
};

export const markNotificationAsRead = async (id) => {
  return await sql`
    UPDATE notifications
    SET status = 'read'
    WHERE notification_id = ${id}
    RETURNING *
  `;
};

export const deleteNotification = async (id) => {
  return await sql`
    DELETE FROM notifications
    WHERE notification_id = ${id}
    RETURNING *
  `;
};