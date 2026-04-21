import { calculateReadinessScore, normaliseSkillRecords, scoreColour } from '../../src/analytics/skillScoreCalculator.js';

describe('calculateReadinessScore', () => {
    test('returns 0 for empty array', () => {
        expect(calculateReadinessScore([])).toBe(0);
    });

    test('returns correct average', () => {
        const records = [
            { skillCategory: 'Communication', currentScore: 80 },
            { skillCategory: 'Technical', currentScore: 60 },
        ];
        expect(calculateReadinessScore(records)).toBe(70);
    });

    test('rounds to 2 decimal places', () => {
        const records = [
            { skillCategory: 'Communication', currentScore: 72 },
            { skillCategory: 'Technical', currentScore: 55.5 },
            { skillCategory: 'Teamwork', currentScore: 88 },
            { skillCategory: 'Leadership', currentScore: 40 },
            { skillCategory: 'Problem Solving', currentScore: 65.25 },
        ];
        expect(calculateReadinessScore(records)).toBe(64.15);
    });
});

describe('normaliseSkillRecords', () => {
    test('fills in missing categories with score 0', () => {
        const records = [
            { skillCategory: 'Communication', currentScore: 72, lastUpdated: '2025-04-10T09:00:00Z' },
        ];
        const result = normaliseSkillRecords(records);
        expect(result).toHaveLength(5);
        const technical = result.find(r => r.skillCategory === 'Technical');
        expect(technical.currentScore).toBe(0);
    });

    test('returns all 5 categories', () => {
        const result = normaliseSkillRecords([]);
        expect(result).toHaveLength(5);
    });
});

describe('scoreColour', () => {
    test('returns danger for score below 40', () => {
        expect(scoreColour(30)).toBe('danger');
    });

    test('returns warning for score between 40 and 70', () => {
        expect(scoreColour(55)).toBe('warning');
    });

    test('returns success for score 70 and above', () => {
        expect(scoreColour(80)).toBe('success');
    });
});