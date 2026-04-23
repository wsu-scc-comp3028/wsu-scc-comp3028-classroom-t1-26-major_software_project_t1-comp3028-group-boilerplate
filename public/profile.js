const form = document.getElementById('form');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  msg.textContent = '';
  msg.className = 'message';

  if (!firstName || !lastName || !email || !password) {
    msg.textContent = 'All fields are required';
    msg.classList.add('error');
    return;
  }

  if (!email.includes('@')) {
    msg.textContent = 'Invalid email';
    msg.classList.add('error');
    return;
  }

  if (password.length < 6) {
    msg.textContent = 'Password must be 6+ characters';
    msg.classList.add('error');
    return;
  }

  const name = `${firstName} ${lastName}`;

  try {
    const res = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    msg.textContent = data.message;

    if (res.ok) {
      msg.classList.add('success');
      form.reset();
    } else {
      msg.classList.add('error');
    }

  } catch {
    msg.textContent = 'Server error';
    msg.classList.add('error');
  }
});