const form = document.getElementById('form');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  msg.textContent = '';
  msg.className = "message";

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const course = document.getElementById('course').value.trim();
  const yearLevel = document.getElementById('yearLevel').value.trim();
  const careerInterest = document.getElementById('careerInterest').value.trim();

  const name = `${firstName} ${lastName}`.trim();

  if (!firstName || !lastName || !email || !password) {
    msg.textContent = 'All fields are required';
    msg.classList.add('error');
    return;
  }

  try {
    const response = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        password,
        studentId,
        course,
        yearLevel,
        careerInterest
      })
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  msg.textContent = "Invalid email format";
  msg.classList.add("error");
  return;
}

if (password.length < 6) {
  msg.textContent = "Password must be at least 6 characters";
  msg.classList.add("error");
  return;
}
    const data = await response.json();

    if (!response.ok) {
      msg.textContent = data.message || 'Failed to create profile';
      msg.classList.add('error');
      return;
    }

    msg.textContent = data.message;
    msg.classList.add('success');

    form.reset();
  } catch (error) {
    msg.textContent = 'Something went wrong';
    msg.classList.add('error');
  }
});