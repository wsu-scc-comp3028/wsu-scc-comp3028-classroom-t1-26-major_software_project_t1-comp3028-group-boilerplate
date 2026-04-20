const form = document.getElementById('updateForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const user_id = Number(document.getElementById('user_id').value);
  const skill_name = document.getElementById('skill_name').value.trim();
  const level = document.getElementById('level').value;

  message.textContent = '';
  message.className = 'message';

  if (!user_id || !skill_name || !level) {
    message.textContent = 'All fields are required';
    return;
  }

  try {
    const response = await fetch('/api/skills/update', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_id,
        skill_name,
        level
      })
    });

    const data = await response.json();
    message.textContent = data.message;
  } catch (error) {
    message.textContent = 'Server error';
  }
});