export const getNotificationLabel = (type) => {
  const labels = {
    general: 'General Update',
    skill: 'Skill Update',
    deadline: 'Deadline Reminder',
    inactivity: 'Inactivity Reminder',
    skill_gap: 'Skill Gap Suggestion'
  };

  return labels[type] || 'Notification';
};