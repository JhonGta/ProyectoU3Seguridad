const loginForm = document.getElementById('login-form');
const twofaForm = document.getElementById('2fa-form');
const messageDiv = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  messageDiv.textContent = '';
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  // Aquí deberías enviar también el captcha
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  if (res.ok && data.secret) {
    loginForm.style.display = 'none';
    twofaForm.style.display = 'block';
    messageDiv.textContent = 'Introduce el código 2FA enviado.';
    window._2faUser = username;
  } else {
    messageDiv.textContent = data.message || 'Error de autenticación';
  }
});

twofaForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  messageDiv.textContent = '';
  const token = document.getElementById('2fa-token').value;
  const username = window._2faUser;
  const res = await fetch('/api/auth/2fa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, token })
  });
  const data = await res.json();
  if (res.ok) {
    messageDiv.style.color = '#388e3c';
    messageDiv.textContent = '¡Autenticación exitosa!';
    twofaForm.style.display = 'none';
  } else {
    messageDiv.textContent = data.message || 'Código 2FA incorrecto';
  }
});
