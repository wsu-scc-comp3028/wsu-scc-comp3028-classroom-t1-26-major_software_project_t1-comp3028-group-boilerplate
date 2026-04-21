import { eventBus } from '../../src/events/analyticsEventListener.js';
import { activityLogs, skillRecords } from '../../src/db/mockDb.js';

describe('REQ-002: Track Activity Completion and Skill Update', () => {

    test('AC §1: workshop_attended event updates activity log', () => {
        const beforeCount = activityLogs.length;

        eventBus.emit('workshop_attended', {
            userID: 1,
            skillCategory: 'Communication',
            pointsAwarded: 10,
            description: 'Test Workshop',
        });

        expect(activityLogs.length).toBe(beforeCount + 1);
        const last = activityLogs[activityLogs.length - 1];
        expect(last.eventType).toBe('workshop_attended');
        expect(last.skillCategory).toBe('Communication');
        expect(last.userID).toBe(1);
    });

    test('AC §2: assessment_completed event recalculates skill score', () => {
        const before = skillRecords.find(r => r.userID === 1 && r.skillCategory === 'Technical');
        const scoreBefore = before ? before.currentScore : 0;

        eventBus.emit('assessment_completed', {
            userID: 1,
            skillCategory: 'Technical',
            pointsAwarded: 10,
            description: 'Test Assessment',
        });

        const after = skillRecords.find(r => r.userID === 1 && r.skillCategory === 'Technical');
        expect(after.currentScore).toBeGreaterThan(scoreBefore);
    });

    test('AC §3: event type and timestamp are saved to activity log', () => {
        eventBus.emit('workshop_attended', {
            userID: 1,
            skillCategory: 'Leadership',
            pointsAwarded: 5,
            description: 'Leadership Test',
        });

        const last = activityLogs[activityLogs.length - 1];
        expect(last.eventType).toBeDefined();
        expect(last.timestamp).toBeDefined();
        expect(new Date(last.timestamp).toString()).not.toBe('Invalid Date');
    });

    test('AC §4: score does not exceed 100', () => {
        eventBus.emit('workshop_attended', {
            userID: 1,
            skillCategory: 'Teamwork',
            pointsAwarded: 999,
            description: 'Huge Points Test',
        });

        const record = skillRecords.find(r => r.userID === 1 && r.skillCategory === 'Teamwork');
        expect(record.currentScore).toBeLessThanOrEqual(100);
    });

    test('DOD §1: activity log stores eventType, timestamp and skillCategory', () => {
        eventBus.emit('assessment_completed', {
            userID: 1,
            skillCategory: 'Problem Solving',
            pointsAwarded: 8,
            description: 'DOD Test',
        });

        const last = activityLogs[activityLogs.length - 1];
        expect(last).toHaveProperty('eventType');
        expect(last).toHaveProperty('timestamp');
        expect(last).toHaveProperty('skillCategory');
    });
});