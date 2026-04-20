const form = document.getElementById('skillForm');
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
    message.classList.add('error');
    return;
  }

  try {
    const response = await fetch('/api/skills/add', {
      method: 'POST',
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

    if (response.ok) {
      message.textContent = 'Skill added successfully';
      message.classList.add('success');
      form.reset();
    } else {
      message.textContent = data.message || 'Something went wrong';
      message.classList.add('error');
    }
  } catch (error) {
    message.textContent = 'Server error';
    message.classList.add('error');
  }
});