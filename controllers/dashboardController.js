import { getDashboardData } from '../services/dashboardService.js';

export function showDashboard(req, res, next) {
  try {
    const studentId = req.query.studentId || 1;
    const dashboardData = getDashboardData(studentId);

    res.render('dashboard', {
      title: 'Student Progress Dashboard',
      ...dashboardData
    });
  } catch (error) {
    next(error);
  }
}