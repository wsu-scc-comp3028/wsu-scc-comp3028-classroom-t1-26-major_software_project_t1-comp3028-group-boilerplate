import { EventEmitter } from 'node:events';
import { activityLogs, skillRecords, scoreHistory } from '../db/mockDb.js';

export const eventBus = new EventEmitter();

let nextLogID = activityLogs.length + 1;

/**
 * REQ-002 AC §1,2,3: When a workshop_attended or assessment_completed event fires,
 * update the activity log and recalculate the skill score.
 */
eventBus.on('workshop_attended', (payload) => handleActivityEvent('workshop_attended', payload));
eventBus.on('assessment_completed', (payload) => handleActivityEvent('assessment_completed', payload));

function handleActivityEvent(eventType, { userID, skillCategory, pointsAwarded, description }) {
    // REQ-002 AC §3: save event type and timestamp to activity log
    const newLog = {
        logID: nextLogID++,
        userID,
        eventType,
        skillCategory,
        pointsAwarded,
        description,
        timestamp: new Date().toISOString(),
    };
    activityLogs.push(newLog);

    // REQ-002 AC §1,2: recalculate skill score
    const existing = skillRecords.find(r => r.userID === userID && r.skillCategory === skillCategory);
    if (existing) {
        existing.currentScore = Math.min(100, Number(existing.currentScore) + Number(pointsAwarded));
        existing.lastUpdated = new Date().toISOString();
    } else {
        skillRecords.push({
            skillRecordID: skillRecords.length + 1,
            userID,
            skillCategory,
            currentScore: Math.min(100, Number(pointsAwarded)),
            lastUpdated: new Date().toISOString(),
        });
    }

    // REQ-002 AC §4: emit milestone_achieved if score hits 50% or 75%
    const updated = skillRecords.find(r => r.userID === userID && r.skillCategory === skillCategory);
    const milestones = [50, 75];
    milestones.forEach(milestone => {
        if (updated && updated.currentScore >= milestone) {
            eventBus.emit('milestone_achieved', { userID, skillCategory, milestone });
        }
    });

    // snapshot readiness score history
    const userRecords = skillRecords.filter(r => r.userID === userID);
    const avg = userRecords.reduce((sum, r) => sum + r.currentScore, 0) / userRecords.length;
    scoreHistory.push({
        historyID: scoreHistory.length + 1,
        userID,
        readinessScore: Math.round(avg * 100) / 100,
        recordedAt: new Date().toISOString(),
    });

    console.log(`[EventBus] ${eventType} processed for userID ${userID} — ${skillCategory} updated`);
}

eventBus.on('milestone_achieved', ({ userID, skillCategory, milestone }) => {
    console.log(`[EventBus] 🏆 Milestone achieved! userID ${userID} reached ${milestone}% in ${skillCategory}`);
});