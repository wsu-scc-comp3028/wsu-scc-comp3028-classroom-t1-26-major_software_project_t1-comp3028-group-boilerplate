const sampleProgressData = {
    studentName: "Aalap Vinchure",
    completedActivities: 8,
    totalActivities: 12,
    skills: [
      { name: "Communication", progress: 80 },
      { name: "Problem Solving", progress: 70 },
      { name: "Teamwork", progress: 85 },
      { name: "Technical Skills", progress: 65 },
      { name: "Leadership", progress: 75 },
      { name: "Adaptability", progress: 68 },
      { name: "Resume Readiness", progress: 60 }
    ]
  };
  
  function calculateReadinessScore(data) {
    const activityScore =
      (data.completedActivities / data.totalActivities) * 100;
  
    const totalSkillProgress = data.skills.reduce((sum, skill) => {
      return sum + skill.progress;
    }, 0);
  
    const averageSkillScore =
      totalSkillProgress / data.skills.length;
  
    return Math.round(
      (activityScore + averageSkillScore) / 2
    );
  }
  
  function getReadinessStatus(score) {
    if (score >= 80) return "High";
    if (score >= 60) return "Moderate";
    return "Needs Improvement";
  }

  function calculateCompletionPercentage(data) {
    return Math.round(
      (data.completedActivities / data.totalActivities) * 100
    );
  }

  export const getAnalyticsDashboard = (req, res) => {
    const readinessScore =
      calculateReadinessScore(sampleProgressData);
    const completionPercentage =
  calculateCompletionPercentage(sampleProgressData);
  
    res.render("analytics", {
      title: "Skill Progress Tracking & Analytics",
      data: sampleProgressData,
      readinessScore,
      completionPercentage
    });
  };
  
  function countLowProgressSkills(skills) {
    return skills.filter(skill => skill.progress < 70).length;
}

function calculateAverageSkillScore(skills) {
    const total = skills.reduce((sum, skill) => sum + skill.progress, 0);
    return Math.round(total / skills.length);
}

function countStrongSkills(skills) {
    return skills.filter(skill => skill.progress >= 75).length;
}

function getCareerRecommendations(skills) {
    return skills
      .filter(skill => skill.progress < 70)
      .map(skill => `Improve ${skill.name} by completing a related career activity`);
  }

  export const getAnalyticsApi = (req, res) => {
    const readinessScore =
      calculateReadinessScore(sampleProgressData);
    const readinessStatus =
      getReadinessStatus(readinessScore);
  
    res.json({
      apiVersion: "1.0",
      status: "OK",
      generatedAt: new Date().toISOString(),
      message: "Analytics data retrieved successfully",
      generatedAt: new Date().toISOString(),
      success: true,
      student: sampleProgressData.studentName,
      completedActivities: sampleProgressData.completedActivities,
      totalActivities: sampleProgressData.totalActivities,
      highestSkill: sampleProgressData.skills[0].name,
      highestSkillProgress: sampleProgressData.skills[0].progress,
      weakestSkill: sampleProgressData.skills[sampleProgressData.skills.length - 1].name,
      weakestSkillProgress:
        sampleProgressData.skills[sampleProgressData.skills.length - 1].progress,
      skills: sampleProgressData.skills.sort((a, b) => b.progress - a.progress),
      readinessScore,
      readinessStatus,
      careerRank:
        readinessScore >= 80 ? "Gold" :
        readinessScore >= 60 ? "Silver" :
        "Bronze",
      readinessColor: readinessScore >= 80 ? "green" : readinessScore >= 60 ? "orange" : "red",
      pointsToHighReadiness: readinessScore >= 80 ? 0 : 80 - readinessScore,
      totalSkills: sampleProgressData.skills.length,
      skillsAboveSeventy: sampleProgressData.skills.filter(skill => skill.progress >= 70).length,
      skillsBelowSeventy: sampleProgressData.skills.filter(skill => skill.progress < 70).length,
      eliteSkillsCount: sampleProgressData.skills.filter(skill => skill.progress >= 80).length,
      eliteSkillsPercentage: Math.round((sampleProgressData.skills.filter(skill => skill.progress >= 80).length / sampleProgressData.skills.length) * 100),
      balancedProfile: calculateAverageSkillScore(sampleProgressData.skills) >= 70 && countLowProgressSkills(sampleProgressData.skills) <= 2,
      employabilityTrend: readinessScore >= 75 ? "Rising Strongly" : readinessScore >= 60 ? "Improving" : "Needs Attention",
      analyticsConfidence: "High",
      completionPercentage: calculateCompletionPercentage(sampleProgressData),
      lowProgressSkills: countLowProgressSkills(sampleProgressData.skills),
      averageSkillScore: calculateAverageSkillScore(sampleProgressData.skills),
      strongSkills: countStrongSkills(sampleProgressData.skills),
      recommendations: getCareerRecommendations(sampleProgressData.skills),
      totalRecommendations: getCareerRecommendations(sampleProgressData.skills).length,
      summaryMessage: "Student is progressing steadily with moderate career readiness.",
      priorityImprovement: sampleProgressData.skills[sampleProgressData.skills.length - 1].name,
      
    });
    
  };