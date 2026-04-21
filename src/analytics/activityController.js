import { eventBus } from '../events/analyticsEventListener.js';
import { activityLogs } from '../db/mockDb.js';

/**
 * GET /analytics/log-activity
 * Shows the form to log a new activity (REQ-002)
 */
export function logActivityForm(req, res) {
    const userID = 1;
    const recentLogs = activityLogs
        .filter(l => l.userID === userID)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 10);

    res.render('logActivity', {
        title: 'Log Activity',
        recentLogs,
        success: null,
        error: null,
    });
}

/**
 * POST /analytics/log-activity
 * Fires an event to update skill scores (REQ-002 AC §1,2,3)
 */
export function logActivity(req, res, next) {
    try {
        const { eventType, skillCategory, pointsAwarded, description } = req.body;

        if (!eventType || !skillCategory || !pointsAwarded || !description) {
            const userID = 1;
            const recentLogs = activityLogs
                .filter(l => l.userID === userID)
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, 10);

            return res.render('logActivity', {
                title: 'Log Activity',
                recentLogs,
                error: 'Please fill in all fields.',
                success: null,
            });
        }

        // REQ-002: fire the event — listener handles score update
        eventBus.emit(eventType, {
            userID: 1,
            skillCategory,
            pointsAwarded: parseFloat(pointsAwarded),
            description,
        });

        const recentLogs = activityLogs
            .filter(l => l.userID === 1)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 10);

        res.render('logActivity', {
            title: 'Log Activity',
            recentLogs,
            success: `Activity logged! Your ${skillCategory} score has been updated.`,
            error: null,
        });
    } catch (err) {
        next(err);
    }
}