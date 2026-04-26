// Temporary notification data used before connecting to a real database
// This simulates stored notifications for testing and development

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


// Function to get all notifications that belong to a specific user
function getNotificationsByUser(userId) {
  return notifications.filter(notification => notification.user_id === Number(userId));
}

// Export the function so other files can use it
export default {
  getNotificationsByUser,
  markAsRead
};

// Function to mark a specific notification as read

function markAsRead(id) {
    // Find the notification in the array that matches the given ID
  const notification = notifications.find(n => n.notification_id === id);

  if (!notification) return null;


    // Return the updated notification object
  notification.status = "read";

    // Return the updated notification object
  return notification;
}
