function obterUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem('usuarioLogado'));
  } catch (erro) {
    return null;
  }
}

function escaparConta(valor = '') {
  return String(valor).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function sairDaConta() {
  localStorage.removeItem('usuarioLogado');
  window.location.href = 'login.html';
}

function renderContaUsuario() {
  const container = document.querySelector('[data-account-area]');
  if (!container) return;

  const usuario = obterUsuarioLogado();
  const nome = typeof usuario?.nome === 'string' ? usuario.nome.trim() : '';
  if (!nome) {
    container.innerHTML = `
      <a class="login-button" href="login.html">
        <i data-lucide="user"></i>
        Entrar
      </a>
    `;
  } else {
    const primeiroNome = nome.split(/\s+/)[0];
    container.innerHTML = `
      <div class="account-menu">
        <button class="account-trigger" type="button" aria-expanded="false">
          <i data-lucide="user-check"></i>
          <span><small>Conta</small><strong>${escaparConta(primeiroNome)}</strong></span>
          <i data-lucide="chevron-down"></i>
        </button>
        <div class="account-dropdown" aria-label="Opcoes da conta">
          <a href="meus-ingressos.html"><i data-lucide="ticket"></i> Meus ingressos</a>
          <a href="login.html" data-switch-account><i data-lucide="repeat"></i> Trocar conta</a>
          <button type="button" data-logout><i data-lucide="log-out"></i> Sair</button>
        </div>
      </div>
    `;
  }

  const trigger = container.querySelector('.account-trigger');
  const menu = container.querySelector('.account-menu');
  if (trigger && menu) {
    trigger.addEventListener('click', () => {
      const aberto = menu.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(aberto));
    });

    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.classList.contains('open')) return;

      event.preventDefault();
      menu.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    });
  }

  const logout = container.querySelector('[data-logout]');
  if (logout) {
    logout.addEventListener('click', sairDaConta);
  }

  const switchAccount = container.querySelector('[data-switch-account]');
  if (switchAccount) {
    switchAccount.addEventListener('click', () => localStorage.removeItem('usuarioLogado'));
  }

  document.addEventListener('click', (event) => {
    if (!container.contains(event.target)) {
      container.querySelector('.account-menu')?.classList.remove('open');
      container.querySelector('.account-trigger')?.setAttribute('aria-expanded', 'false');
    }
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

renderContaUsuario();