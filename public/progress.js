async function loadProgressHistory() {
  try {
    const response = await fetch('/api/progress');
    const data = await response.json();

    const tableBody = document.getElementById('historyTableBody');
    tableBody.innerHTML = '';

    data.history.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.id}</td>
        <td>${item.user_id}</td>
        <td>${item.skill_name}</td>
        <td>${item.old_level}</td>
        <td>${item.new_level}</td>
        <td>${item.updated_at}</td>
      `;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading progress history:', error);
  }
}

loadProgressHistory();