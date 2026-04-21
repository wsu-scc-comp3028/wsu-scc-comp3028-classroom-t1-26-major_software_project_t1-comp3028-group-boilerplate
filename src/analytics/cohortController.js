import { users, skillRecords, activityLogs } from '../db/mockDb.js';
import { calculateReadinessScore, normaliseSkillRecords } from './skillScoreCalculator.js';

/**
 * GET /analytics/cohort
 * REQ-003: Advisor sees all students with Readiness Score, last activity, activity count.
 */
export function cohortView(req, res, next) {
    try {
        const sortBy     = req.query.sortBy     ?? 'fullName';
        const filterBelow = req.query.filterBelow ? parseInt(req.query.filterBelow) : null;

        // Build cohort data for all students
        const students = users
            .filter(u => u.role === 'student')
            .map(student => {
                const records       = skillRecords.filter(r => r.userID === student.userID);
                const normalised    = normaliseSkillRecords(records);
                const readinessScore = calculateReadinessScore(normalised);

                const logs          = activityLogs.filter(l => l.userID === student.userID);
                const lastActivity  = logs.length > 0
                    ? logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0].timestamp
                    : null;

                return {
                    ...student,
                    readinessScore,
                    lastActivity,
                    activityCount: logs.length,
                };
            });

        // REQ-003 AC §4: filter below readiness threshold
        const filtered = filterBelow !== null
            ? students.filter(s => s.readinessScore < filterBelow)
            : students;

        // REQ-003 AC §2: sort by readiness score ascending or name
        const sorted = [...filtered].sort((a, b) => {
            if (sortBy === 'readinessScore') return a.readinessScore - b.readinessScore;
            if (sortBy === 'activityCount')  return b.activityCount - a.activityCount;
            return a.fullName.localeCompare(b.fullName);
        });

        res.render('cohort', {
            title: 'Cohort Progress',
            students: sorted,
            sortBy,
            filterBelow,
        });
    } catch (err) {
        next(err);
    }
}

/**
 * GET /analytics/cohort/:studentId
 * REQ-003 AC §3: Advisor clicks a student to see their detailed dashboard.
 */
export async function studentDetail(req, res, next) {
    try {
        const studentId = parseInt(req.params.studentId);
        const student   = users.find(u => u.userID === studentId && u.role === 'student');

        if (!student) {
            return res.status(404).render('error', { title: 'Not Found', message: 'Student not found.' });
        }

        const records        = skillRecords.filter(r => r.userID === studentId);
        const skills         = normaliseSkillRecords(records).map(s => ({
            ...s,
            currentScore: Number(s.currentScore),
        }));
        const readinessScore = calculateReadinessScore(skills);
        const logs           = activityLogs
            .filter(l => l.userID === studentId)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        res.render('studentDetail', {
            title: `${student.fullName} — Progress`,
            student,
            skills,
            readinessScore,
            activityLog: logs,
        });
    } catch (err) {
        next(err);
    }
}