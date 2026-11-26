const API_URL = 'http://localhost:8080';
const loginForm = document.querySelector('#loginForm');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const feedback = document.querySelector('#loginFeedback');
const passwordToggle = document.querySelector('.password-toggle');

passwordToggle.addEventListener('click', () => {
  const showPassword = passwordInput.type === 'password';
  passwordInput.type = showPassword ? 'text' : 'password';
  passwordToggle.setAttribute('aria-label', showPassword ? 'Ocultar senha' : 'Mostrar senha');
  passwordToggle.innerHTML = `<i data-lucide="${showPassword ? 'eye-off' : 'eye'}"></i>`;

  if (window.lucide) {
    lucide.createIcons();
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  feedback.classList.remove('success');

  if (!emailInput.validity.valid) {
    feedback.textContent = 'Informe um e-mail valido.';
    emailInput.focus();
    return;
  }

  if (passwordInput.value.trim().length < 6) {
    feedback.textContent = 'A senha precisa ter pelo menos 6 caracteres.';
    passwordInput.focus();
    return;
  }

  feedback.textContent = 'Entrando...';

  try {
    const resposta = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailInput.value.trim(),
        senha: passwordInput.value
      })
    });

    if (!resposta.ok) {
      const mensagem = await resposta.text();
      throw new Error(mensagem || 'Nao foi possivel entrar.');
    }

    const usuario = await resposta.json();
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    feedback.textContent = 'Login realizado com sucesso.';
    feedback.classList.add('success');

    const params = new URLSearchParams(window.location.search);
    window.location.href = params.get('redirect') || 'index.html';
  } catch (erro) {
    feedback.textContent = erro.message;
  }
});

if (window.lucide) {
  lucide.createIcons();
}
