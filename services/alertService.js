import { students, alerts, readinessSnapshots } from '../data/mockData.js';
import { calculateRiskBand } from './analyticsService.js';

export function getAlertData(studentId = 1) {
  const student = students.find((item) => item.id === Number(studentId));

  if (!student) {
    throw new Error('Student not found');
  }

  const studentAlerts = alerts.filter((item) => item.studentId === student.id);
  const latestSnapshot = readinessSnapshots
    .filter((item) => item.studentId === student.id)
    .slice(-1)[0];

  const score = latestSnapshot ? latestSnapshot.score : 0;

  return {
    student,
    readinessScore: score,
    currentRiskBand: calculateRiskBand(score),
    alerts: studentAlerts
  };
}
