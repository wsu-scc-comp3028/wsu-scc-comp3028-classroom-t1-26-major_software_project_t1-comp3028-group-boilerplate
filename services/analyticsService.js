export function calculateCompletedActivities(activityList) {
  return activityList.length;
}

export function calculateSkillGrowth(skillList) {
  return skillList.map((skill) => ({
    name: skill.name,
    level: skill.level
  }));
}

export function getLatestReadinessSnapshot(snapshotList) {
  if (!snapshotList.length) {
    return {
      score: 0,
      band: 'No Data',
      createdAt: null
    };
  }

  return snapshotList[snapshotList.length - 1];
}

export function calculateRiskBand(readinessScore) {
  if (readinessScore >= 80) return 'Low';
  if (readinessScore >= 50) return 'Medium';
  return 'High';
}