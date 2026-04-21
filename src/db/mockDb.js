export const users = [
    {
        userID: 1,
        email: 'student@westernsydney.edu.au',
        role: 'student',
        fullName: 'Alex Johnson',
        careerGoalID: 1,
    },
    {
        userID: 2,
        email: 'advisor@westernsydney.edu.au',
        role: 'advisor',
        fullName: 'Dr. Sarah Lee',
        careerGoalID: null,
    },
];

export const skillRecords = [
    { skillRecordID: 1, userID: 1, skillCategory: 'Communication',  currentScore: 72.00, lastUpdated: '2025-04-10T09:00:00Z' },
    { skillRecordID: 2, userID: 1, skillCategory: 'Technical',      currentScore: 55.50, lastUpdated: '2025-04-12T14:30:00Z' },
    { skillRecordID: 3, userID: 1, skillCategory: 'Teamwork',       currentScore: 88.00, lastUpdated: '2025-04-08T11:00:00Z' },
    { skillRecordID: 4, userID: 1, skillCategory: 'Leadership',     currentScore: 40.00, lastUpdated: '2025-04-05T10:00:00Z' },
    { skillRecordID: 5, userID: 1, skillCategory: 'Problem Solving',currentScore: 65.25, lastUpdated: '2025-04-15T16:00:00Z' },
];

export const activityLogs = [
    { logID: 1,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Communication',   pointsAwarded: 12.00, timestamp: '2025-04-10T09:00:00Z', description: 'Public Speaking Workshop' },
    { logID: 2,  userID: 1, eventType: 'assessment_completed', skillCategory: 'Technical',       pointsAwarded: 15.50, timestamp: '2025-04-12T14:30:00Z', description: 'JavaScript Assessment' },
    { logID: 3,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Teamwork',        pointsAwarded: 18.00, timestamp: '2025-04-08T11:00:00Z', description: 'Group Project Sprint' },
    { logID: 4,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Leadership',      pointsAwarded: 10.00, timestamp: '2025-04-05T10:00:00Z', description: 'Leadership Fundamentals' },
    { logID: 5,  userID: 1, eventType: 'assessment_completed', skillCategory: 'Problem Solving', pointsAwarded: 15.25, timestamp: '2025-04-15T16:00:00Z', description: 'Logic & Algorithms Quiz' },
    { logID: 6,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Communication',   pointsAwarded: 20.00, timestamp: '2025-04-02T10:00:00Z', description: 'Interview Preparation' },
    { logID: 7,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Technical',       pointsAwarded: 20.00, timestamp: '2025-04-01T09:00:00Z', description: 'Database Design Workshop' },
    { logID: 8,  userID: 1, eventType: 'assessment_completed', skillCategory: 'Teamwork',        pointsAwarded: 20.00, timestamp: '2025-03-28T13:00:00Z', description: 'Agile Team Assessment' },
    { logID: 9,  userID: 1, eventType: 'workshop_attended',    skillCategory: 'Leadership',      pointsAwarded: 10.00, timestamp: '2025-03-20T10:00:00Z', description: 'Conflict Resolution Seminar' },
    { logID: 10, userID: 1, eventType: 'assessment_completed', skillCategory: 'Problem Solving', pointsAwarded: 25.00, timestamp: '2025-03-15T15:00:00Z', description: 'Critical Thinking Assessment' },
];

export const scoreHistory = [
    { historyID: 1, userID: 1, readinessScore: 42.10, recordedAt: '2025-02-01T00:00:00Z' },
    { historyID: 2, userID: 1, readinessScore: 51.30, recordedAt: '2025-03-01T00:00:00Z' },
    { historyID: 3, userID: 1, readinessScore: 58.70, recordedAt: '2025-04-01T00:00:00Z' },
    { historyID: 4, userID: 1, readinessScore: 64.15, recordedAt: '2025-04-15T00:00:00Z' },
];