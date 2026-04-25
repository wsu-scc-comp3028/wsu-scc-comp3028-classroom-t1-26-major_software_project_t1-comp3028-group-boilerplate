import { students, activities, skills, readinessSnapshots } from '../data/mockData.js';
import {
  calculateCompletedActivities,
  calculateSkillGrowth,
  getLatestReadinessSnapshot,
  calculateRiskBand
} from './analyticsService.js';

export function getDashboardData(studentId = 1) {
  const student = students.find((item) => item.id === Number(studentId));

  if (!student) {
    throw new Error('Student not found');
  }

  const studentActivities = activities.filter((item) => item.studentId === student.id);
  const studentSkills = skills.filter((item) => item.studentId === student.id);
  const studentSnapshots = readinessSnapshots.filter((item) => item.studentId === student.id);

  const latestSnapshot = getLatestReadinessSnapshot(studentSnapshots);

  return {
    student,
    completedActivities: calculateCompletedActivities(studentActivities),
    skillGrowth: calculateSkillGrowth(studentSkills),
    readinessScore: latestSnapshot.score,
    readinessBand: latestSnapshot.band,
    latestRiskBand: calculateRiskBand(latestSnapshot.score),
    recentActivities: studentActivities
  };
} 