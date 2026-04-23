const skillForm = document.getElementById('skillForm');
const msg = document.getElementById('msg');

skillForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  msg.textContent = '';
  msg.className = 'message';

  const skillName = document.getElementById('skillName').value.trim();
  const level = document.getElementById('level').value;
  const category = document.getElementById('category').value.trim();

  if (!skillName || !level) {
    msg.textContent = 'Skill name and level are required';
    msg.classList.add('error');
    return;
  }

  const token = localStorage.getItem('token');

  if (!token) {
    msg.textContent = 'Please log in first';
    msg.classList.add('error');
    return;
  }

  try {
    const response = await fetch('/api/skills', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify({
        skillName,
        level,
        category
      })
    });

    const data = await response.json();

    if (!response.ok) {
      msg.textContent = data.message || 'Failed to add skill';
      msg.classList.add('error');
      return;
    }

    msg.textContent = data.message;
    msg.classList.add('success');
    skillForm.reset();
  } catch (error) {
    msg.textContent = 'Something went wrong';
    msg.classList.add('error');
  }
});