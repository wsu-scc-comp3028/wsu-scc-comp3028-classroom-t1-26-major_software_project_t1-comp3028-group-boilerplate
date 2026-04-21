import { users, skillRecords, activityLogs } from '../../src/db/mockDb.js';
import { calculateReadinessScore, normaliseSkillRecords } from '../../src/analytics/skillScoreCalculator.js';

// Helper that mirrors cohortController logic so we can test it in isolation
function buildCohortData({ sortBy = 'fullName', filterBelow = null } = {}) {
    const students = users
        .filter(u => u.role === 'student')
        .map(student => {
            const records        = skillRecords.filter(r => r.userID === student.userID);
            const normalised     = normaliseSkillRecords(records);
            const readinessScore = calculateReadinessScore(normalised);
            const logs           = activityLogs.filter(l => l.userID === student.userID);
            const lastActivity   = logs.length > 0
                ? logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0].timestamp
                : null;

            return { ...student, readinessScore, lastActivity, activityCount: logs.length };
        });

    const filtered = filterBelow !== null
        ? students.filter(s => s.readinessScore < filterBelow)
        : students;

    return [...filtered].sort((a, b) => {
        if (sortBy === 'readinessScore') return a.readinessScore - b.readinessScore;
        if (sortBy === 'activityCount')  return b.activityCount - a.activityCount;
        return a.fullName.localeCompare(b.fullName);
    });
}

describe('REQ-003: Career Advisor Cohort Progress View', () => {

    test('AC §1: each student has fullName, readinessScore, lastActivity, activityCount', () => {
        const cohort = buildCohortData();
        expect(cohort.length).toBeGreaterThan(0);
        cohort.forEach(s => {
            expect(s).toHaveProperty('fullName');
            expect(s).toHaveProperty('readinessScore');
            expect(s).toHaveProperty('lastActivity');
            expect(s).toHaveProperty('activityCount');
        });
    });

    test('AC §2: sorting by readinessScore ascending puts lowest score first', () => {
        const cohort = buildCohortData({ sortBy: 'readinessScore' });
        for (let i = 1; i < cohort.length; i++) {
            expect(cohort[i].readinessScore).toBeGreaterThanOrEqual(cohort[i - 1].readinessScore);
        }
    });

    test('AC §4: filtering below 30 returns only students under 30% readiness', () => {
        const cohort = buildCohortData({ filterBelow: 30 });
        cohort.forEach(s => {
            expect(s.readinessScore).toBeLessThan(30);
        });
    });

    test('DOD §1: only students appear in cohort (no advisors)', () => {
        const cohort = buildCohortData();
        cohort.forEach(s => {
            expect(s.role).toBe('student');
        });
    });

    test('DOD §2: readinessScore is a number between 0 and 100', () => {
        const cohort = buildCohortData();
        cohort.forEach(s => {
            expect(typeof s.readinessScore).toBe('number');
            expect(s.readinessScore).toBeGreaterThanOrEqual(0);
            expect(s.readinessScore).toBeLessThanOrEqual(100);
        });
    });

    test('activityCount matches actual logs for each student', () => {
        const cohort = buildCohortData();
        cohort.forEach(s => {
            const actualCount = activityLogs.filter(l => l.userID === s.userID).length;
            expect(s.activityCount).toBe(actualCount);
        });
    });
});