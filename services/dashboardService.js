import { users, activities, skills, readinessScores } from '../data/store.js';

export function getDashboardData(userId) {
  const user = users.find(user => user.user_id === Number(userId));
  const userActivities = activities.filter(activity => activity.user_id === Number(userId));
  const userSkills = skills.filter(skill => skill.user_id === Number(userId));
  const readiness = readinessScores.find(score => score.user_id === Number(userId));

  return {
    user,
    activities: userActivities,
    skills: userSkills,
    readiness
  };
}