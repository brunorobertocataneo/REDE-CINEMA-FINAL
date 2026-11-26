const API_URL = 'http://localhost:8080';

const employeeLoginForm = document.querySelector('#employeeLoginForm');
const employeeRegisterForm = document.querySelector('#employeeRegisterForm');
const employeeUser = document.querySelector('#employeeUser');
const employeePassword = document.querySelector('#employeePassword');
const employeeFeedback = document.querySelector('#employeeLoginFeedback');
const employeeRegisterFeedback = document.querySelector('#employeeRegisterFeedback');

function onlyNumbers(value) {
  return String(value || '').replace(/\D/g, '');
}


function limitText(input, maxLength) {
  if (!input) return;
  input.value = input.value.slice(0, maxLength);
}

function formatCpf(value) {
  const numbers = onlyNumbers(value).slice(0, 11);
  return numbers
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function formatPhone(value) {
  const numbers = onlyNumbers(value).slice(0, 11);
  if (numbers.length <= 10) {
    return numbers
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  return numbers
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

function setupEmployeeInputLimits() {
  const cpfInput = document.querySelector('#employeeCpfRegister');
  const phoneInput = document.querySelector('#employeePhoneRegister');
  const emailInput = document.querySelector('#employeeEmailRegister');
  const nameInput = document.querySelector('#employeeNameRegister');

  cpfInput?.addEventListener('input', () => { cpfInput.value = formatCpf(cpfInput.value); });
  phoneInput?.addEventListener('input', () => { phoneInput.value = formatPhone(phoneInput.value); });
  emailInput?.addEventListener('input', () => limitText(emailInput, 255));
  nameInput?.addEventListener('input', () => limitText(nameInput, 255));
}
function showFeedback(element, message, success = false) {
  element.textContent = message;
  element.classList.toggle('success', success);
}

function readValue(selector) {
  return document.querySelector(selector)?.value.trim() || '';
}

function saveEmployeeSession(funcionario) {
  localStorage.setItem('visionFuncionarioLogado', 'true');
  localStorage.setItem('visionFuncionarioId', funcionario.idFuncionario || '');
  localStorage.setItem('visionFuncionarioNome', funcionario.nome || 'Funcionario');
  localStorage.setItem('visionFuncionarioEmail', funcionario.email || '');
  localStorage.setItem('visionFuncionarioCpf', funcionario.cpf || '');
  localStorage.setItem('visionFuncionarioTelefone', funcionario.telefone || '');
  localStorage.setItem('visionFuncionarioUnidade', funcionario.unidade || 'Cacador');
  localStorage.setItem('visionFuncionarioCargo', funcionario.cargo || 'Atendimento');
}

async function postJson(path, payload) {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Nao foi possivel concluir a operacao.');
  }

  return response.json();
}

document.querySelectorAll('.password-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.querySelector(`#${button.dataset.passwordTarget}`);
    if (!input) return;

    const showPassword = input.type === 'password';
    input.type = showPassword ? 'text' : 'password';
    button.setAttribute('aria-label', showPassword ? 'Ocultar senha' : 'Mostrar senha');
    button.innerHTML = `<i data-lucide="${showPassword ? 'eye-off' : 'eye'}"></i>`;

    setupEmployeeInputLimits();

if (window.lucide) {
      lucide.createIcons();
    }
  });
});

employeeLoginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  showFeedback(employeeFeedback, '');

  const usuario = employeeUser.value.trim();
  const senha = employeePassword.value.trim();

  if (!usuario || senha.length < 6) {
    showFeedback(employeeFeedback, 'Informe e-mail/CPF e senha do funcionario.');
    return;
  }

  try {
    const funcionario = await postJson('/auth/funcionario/login', { email: usuario, senha });
    saveEmployeeSession(funcionario);
    showFeedback(employeeFeedback, 'Acesso liberado. Abrindo painel...', true);

    window.setTimeout(() => {
      window.location.href = 'funcionario.html';
    }, 450);
  } catch (error) {
    showFeedback(employeeFeedback, error.message || 'Credenciais de funcionario invalidas.');
  }
});

employeeRegisterForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  showFeedback(employeeRegisterFeedback, '');

  if (!employeeRegisterForm.checkValidity()) {
    employeeRegisterForm.reportValidity();
    return;
  }

  const senha = readValue('#employeePasswordRegister');
  const confirmarSenha = readValue('#employeePasswordConfirm');
  const cpf = onlyNumbers(readValue('#employeeCpfRegister'));
  const telefone = onlyNumbers(readValue('#employeePhoneRegister'));

  if (cpf.length !== 11) {
    showFeedback(employeeRegisterFeedback, 'Informe um CPF com 11 numeros.');
    return;
  }

  if (telefone.length < 10) {
    showFeedback(employeeRegisterFeedback, 'Informe um telefone valido.');
    return;
  }

  if (senha !== confirmarSenha) {
    showFeedback(employeeRegisterFeedback, 'As senhas nao conferem.');
    return;
  }

  const payload = {
    nome: readValue('#employeeNameRegister'),
    cpf,
    email: readValue('#employeeEmailRegister'),
    telefone,
    unidade: readValue('#employeeUnitRegister'),
    cargo: readValue('#employeeRoleRegister'),
    senha
  };

  try {
    const funcionario = await postJson('/auth/funcionario/cadastro', payload);
    saveEmployeeSession(funcionario);
    showFeedback(employeeRegisterFeedback, 'Funcionario cadastrado. Abrindo painel...', true);
    employeeRegisterForm.reset();

    window.setTimeout(() => {
      window.location.href = 'funcionario.html';
    }, 650);
  } catch (error) {
    showFeedback(employeeRegisterFeedback, error.message || 'Erro ao cadastrar funcionario.');
  }
});

setupEmployeeInputLimits();

if (window.lucide) {
  lucide.createIcons();
}
