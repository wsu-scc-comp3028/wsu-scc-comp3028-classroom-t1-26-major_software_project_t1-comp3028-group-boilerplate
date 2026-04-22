const form = document.getElementById('profileForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  message.textContent = '';
  message.className = 'message';

  if (!name || !email || !password) {
    message.textContent = 'All fields are required';
    message.classList.add('error');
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
      message.textContent = 'Profile created successfully';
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