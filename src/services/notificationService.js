const notifications = [
  {
    notification_id: 1,
    user_id: 101,
    type: "deadline",
    message: "Your internship application closes tomorrow.",
    created_at: new Date().toISOString(),
    status: "unread"
  },
  {
    notification_id: 2,
    user_id: 101,
    type: "opportunity",
    message: "A new graduate role matching your profile has been posted.",
    created_at: new Date().toISOString(),
    status: "unread"
  },
  {
    notification_id: 3,
    user_id: 101,
    type: "inactivity",
    message: "You have not updated your career profile in 14 days.",
    created_at: new Date().toISOString(),
    status: "read"
  },
  {
    notification_id: 4,
    user_id: 101,
    type: "skill_gap",
    message: "Your assessment identified a gap in interview preparation skills.",
    created_at: new Date().toISOString(),
    status: "unread"
  }
];

function getNotificationsByUser(userId) {
  return notifications.filter(notification => notification.user_id === Number(userId));
}

export default {
  getNotificationsByUser
};