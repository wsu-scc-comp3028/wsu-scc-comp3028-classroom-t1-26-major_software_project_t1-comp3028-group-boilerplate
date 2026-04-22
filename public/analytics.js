async function loadAnalytics() {
  try {
    const response = await fetch('/api/analytics');
    const data = await response.json();

    const analytics = data.analytics;

    document.getElementById('totalSkills').textContent = analytics.totalSkills;
    document.getElementById('beginner').textContent = analytics.beginner;
    document.getElementById('intermediate').textContent = analytics.intermediate;
    document.getElementById('advanced').textContent = analytics.advanced;

    const tableBody = document.getElementById('skillsTableBody');
    tableBody.innerHTML = '';

    analytics.skills.forEach(skill => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${skill.id}</td>
        <td>${skill.user_id}</td>
        <td>${skill.skill_name}</td>
        <td>${skill.level}</td>
      `;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading analytics:', error);
  }
}

loadAnalytics();