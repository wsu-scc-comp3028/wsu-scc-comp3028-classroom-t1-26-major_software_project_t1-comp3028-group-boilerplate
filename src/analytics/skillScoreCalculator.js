/**
 * skillScoreCalculator.js
 * 
 * Pure functions for computing analytics metrics.
 * Kept stateless so they are unit-testable with 100% line coverage (REQ-001 DOD §3).
 * 
 * Replace `skillRecords` parameter with real DB result rows when PostgreSQL is connected.
 */

const SKILL_CATEGORIES = [
    'Communication',
    'Technical',
    'Teamwork',
    'Leadership',
    'Problem Solving',
];

/**
 * Calculates the overall Readiness Score as a simple average of all skill scores.
 * Returns a value from 0 to 100 rounded to 2 decimal places.
 * 
 * REQ-001 AC §2: Given I've completed at least one activity, my Readiness Score is
 * displayed as a percentage.
 * 
 * @param {Array<{skillCategory: string, currentScore: number}>} skillRecords
 * @returns {number} readiness score 0–100
 */
export function calculateReadinessScore(skillRecords) {
    if (!skillRecords || skillRecords.length === 0) return 0;

    const total = skillRecords.reduce((sum, r) => sum + Number(r.currentScore), 0);
    return Math.round((total / skillRecords.length) * 100) / 100;
}

/**
 * Ensures all 5 skill categories are present, defaulting to 0 for any missing ones.
 * 
 * REQ-001 DOD §2: All skill categories show even if the score is 0.
 * 
 * @param {Array<{skillCategory: string, currentScore: number, lastUpdated: string}>} skillRecords
 * @returns {Array<{skillCategory: string, currentScore: number, lastUpdated: string|null}>}
 */
export function normaliseSkillRecords(skillRecords) {
    return SKILL_CATEGORIES.map(category => {
        const existing = skillRecords.find(r => r.skillCategory === category);
        return existing
            ? { ...existing, currentScore: Number(existing.currentScore) }
            : { skillCategory: category, currentScore: 0, lastUpdated: null };
    });
}

/**
 * Determines the CSS colour class for a score band.
 * Used for progress bar colouring in the dashboard view.
 * 
 * @param {number} score 0–100
 * @returns {'danger'|'warning'|'success'}
 */
export function scoreColour(score) {
    if (score < 40) return 'danger';
    if (score < 70) return 'warning';
    return 'success';
}

export { SKILL_CATEGORIES };