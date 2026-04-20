const profileForm = document.getElementById('profileForm');
const messageDiv = document.getElementById('message');

profileForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  messageDiv.textContent = '';
  messageDiv.className = 'message';

  if (!name || !email || !password) {
    messageDiv.textContent = 'All fields are required';
    messageDiv.classList.add('error');
    return;
  }

  try {
    const response = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      messageDiv.textContent = 'Profile created successfully';
      messageDiv.classList.add('success');
      profileForm.reset();
    } else {
      messageDiv.textContent = data.message || 'Something went wrong';
      messageDiv.classList.add('error');
    }
  } catch (error) {
    messageDiv.textContent = 'Server error';
    messageDiv.classList.add('error');
  }
});