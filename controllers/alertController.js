import { getAlertData } from '../services/alertService.js';

export function showAlerts(req, res, next) {
  try {
    const studentId = req.query.studentId || 1;
    const alertData = getAlertData(studentId);

    res.render('alerts', {
      title: 'Career Risk Alerts',
      ...alertData
    });
  } catch (error) {
    next(error);
  }
}