import {
    skillRecords as allSkillRecords,
    activityLogs as allActivityLogs,
    scoreHistory as allScoreHistory,
    users as allUsers,
} from '../db/mockDb.js';

import {
    calculateReadinessScore,
    normaliseSkillRecords,
    scoreColour,
} from './skillScoreCalculator.js';

export async function getDashboardData(studentId, selectedCategory = null) {
    const user = allUsers.find(u => u.userID === studentId) ?? null;

    const rawRecords = allSkillRecords.filter(r => r.userID === studentId);
    const skills = normaliseSkillRecords(rawRecords).map(s => ({
        ...s,
        colour: scoreColour(s.currentScore),
    }));

    const readinessScore = calculateReadinessScore(skills);

    const activityLog = allActivityLogs
        .filter(log => {
            if (log.userID !== studentId) return false;
            if (selectedCategory && log.skillCategory !== selectedCategory) return false;
            return true;
        })
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const scoreHistoryData = allScoreHistory
        .filter(h => h.userID === studentId)
        .sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt));

    return {
        user,
        skills,
        readinessScore,
        activityLog,
        scoreHistory: scoreHistoryData,
        selectedCategory,
    };
}