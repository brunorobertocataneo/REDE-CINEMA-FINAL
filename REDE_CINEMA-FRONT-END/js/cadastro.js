const API_URL = 'http://localhost:8080';
const signupForm = document.querySelector('#signupForm');
const cadastroButton = signupForm.querySelector('[type="submit"]');
let cadastrando = false;
const nomeInput = document.querySelector('#nome');
const cpfInput = document.querySelector('#cpf');
const emailInput = document.querySelector('#emailCadastro');
const senhaInput = document.querySelector('#senhaCadastro');
const confirmarSenhaInput = document.querySelector('#confirmarSenha');
const feedback = document.querySelector('#signupFeedback');

function somenteNumeros(valor) {
  return valor.replace(/\D/g, '');
}

function formatarCpf(valor) {
  const cpf = somenteNumeros(valor).slice(0, 11);
  return cpf
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function mostrarFeedback(mensagem, sucesso = false) {
  feedback.textContent = mensagem;
  feedback.classList.toggle('success', sucesso);
}

cpfInput.addEventListener('input', () => {
  cpfInput.value = formatarCpf(cpfInput.value);
});

document.querySelectorAll('.password-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.querySelector(`#${button.dataset.target}`);
    const showPassword = input.type === 'password';
    input.type = showPassword ? 'text' : 'password';
    button.setAttribute('aria-label', showPassword ? 'Ocultar senha' : 'Mostrar senha');
    button.innerHTML = `<i data-lucide="${showPassword ? 'eye-off' : 'eye'}"></i>`;

    if (window.lucide) {
      lucide.createIcons();
    }
  });
});

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (cadastrando) return;

  const cpfLimpo = somenteNumeros(cpfInput.value);

  if (nomeInput.value.trim().length < 3) {
    mostrarFeedback('Informe seu nome completo.');
    nomeInput.focus();
    return;
  }

  if (cpfLimpo.length !== 11) {
    mostrarFeedback('Informe um CPF com 11 numeros.');
    cpfInput.focus();
    return;
  }

  if (!emailInput.validity.valid) {
    mostrarFeedback('Informe um e-mail valido.');
    emailInput.focus();
    return;
  }

  if (senhaInput.value.trim().length < 6) {
    mostrarFeedback('A senha precisa ter pelo menos 6 caracteres.');
    senhaInput.focus();
    return;
  }

  if (senhaInput.value !== confirmarSenhaInput.value) {
    mostrarFeedback('As senhas informadas nao conferem.');
    confirmarSenhaInput.focus();
    return;
  }

  const usuario = {
    nome: nomeInput.value.trim(),
    cpf: cpfLimpo,
    email: emailInput.value.trim(),
    senha: senhaInput.value
  };

  cadastrando = true;
  cadastroButton.disabled = true;
  mostrarFeedback('Criando cadastro...');

  try {
    const resposta = await fetch(`${API_URL}/auth/cadastro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(usuario)
    });

    if (!resposta.ok) {
      const mensagem = await resposta.text();
      throw new Error(mensagem || 'Nao foi possivel criar o cadastro.');
    }

    const usuarioCriado = await resposta.json();
    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioCriado));
    mostrarFeedback('Cadastro criado com sucesso.', true);
    window.setTimeout(() => {
      window.location.href = 'index.html';
    }, 600);
  } catch (erro) {
    cadastrando = false;
    cadastroButton.disabled = false;
    mostrarFeedback(erro.message);
  }
});

if (window.lucide) {
  lucide.createIcons();
}
