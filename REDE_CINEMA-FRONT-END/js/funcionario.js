if (localStorage.getItem('visionFuncionarioLogado') !== 'true') {
  window.location.replace('funcionario-login.html');
}

const produtos = [
  { id: 1, nome: 'Pipoca pequena', descricao: 'Pipoca salgada individual', preco: 12.00, icone: 'popcorn' },
  { id: 2, nome: 'Pipoca media', descricao: 'Pipoca salgada para compartilhar', preco: 18.00, icone: 'popcorn' },
  { id: 3, nome: 'Pipoca grande', descricao: 'Balde grande de pipoca salgada', preco: 24.00, icone: 'popcorn' },
  { id: 4, nome: 'Combo casal', descricao: 'Pipoca grande + 2 refrigerantes', preco: 39.90, icone: 'cup-soda' },
  { id: 5, nome: 'Combo familia', descricao: '2 pipocas grandes + 4 refrigerantes', preco: 69.90, icone: 'shopping-basket' }
];

const sessoes = [
  { id: 1, filme: 'Planeta dos Macacos', sala: 'Sala 1', formato: '2D Dublado', horarios: ['14:10', '16:40', '19:20', '21:50'] },
  { id: 2, filme: 'Divertida Mente 2', sala: 'Sala 2', formato: '2D Dublado', horarios: ['13:30', '15:30', '17:30', '19:30'] },
  { id: 3, filme: 'Deadpool & Wolverine', sala: 'Sala 3', formato: '3D Legendado', horarios: ['18:10', '20:50', '22:20'] },
  { id: 4, filme: 'Jurassic Park III', sala: 'Sala 4', formato: '2D Legendado', horarios: ['17:00', '20:10'] },
  { id: 5, filme: 'Carros', sala: 'Sala 2', formato: '2D Dublado', horarios: ['14:00', '16:00', '18:00'] },
  { id: 6, filme: 'Todo Mundo em Panico 6', sala: 'Sala 6', formato: '2D Dublado', horarios: ['15:05', '19:30', '21:35'] }
];

let usuarioAtual = null;
let carrinho = [];
let assentoSelecionado = '';

const productList = document.querySelector('#productList');
const cartList = document.querySelector('#cartList');
const cartTotal = document.querySelector('#cartTotal');
const invoicePanel = document.querySelector('#invoicePanel');
const userForm = document.querySelector('#staffUserForm');
const userFeedback = document.querySelector('#staffUserFeedback');
const paymentMethod = document.querySelector('#paymentMethod');
const issueInvoice = document.querySelector('#issueInvoice');
const employeeLogout = document.querySelector('#employeeLogout');
const employeeName = document.querySelector('#employeeName');
const employeeUnit = document.querySelector('#employeeUnit');
const cpfInput = document.querySelector('#staffCpf');
const ticketForm = document.querySelector('#staffTicketForm');
const ticketMovie = document.querySelector('#ticketMovie');
const ticketSession = document.querySelector('#ticketSession');
const ticketType = document.querySelector('#ticketType');
const ticketFeedback = document.querySelector('#ticketFeedback');
const ticketSeatMap = document.querySelector('#ticketSeatMap');
const selectedSeatText = document.querySelector('#selectedSeatText');

employeeName.textContent = localStorage.getItem('visionFuncionarioNome') || 'Funcionario Caixa';
employeeUnit.textContent = `Unidade ${localStorage.getItem('visionFuncionarioUnidade') || 'Cacador'}`;

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function somenteNumeros(valor) {
  return valor.replace(/\D/g, '');
}

function formatarCpf(valor) {
  const numeros = somenteNumeros(valor).slice(0, 11);
  return numeros
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function totalCarrinho() {
  return carrinho.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

function renderSessoesIngresso() {
  ticketMovie.innerHTML = sessoes.map((sessao) => `
    <option value="${sessao.id}">${sessao.filme}</option>
  `).join('');

  renderHorariosIngresso();
}

function renderHorariosIngresso() {
  const sessao = sessoes.find((item) => item.id === Number(ticketMovie.value)) || sessoes[0];
  ticketSession.innerHTML = sessao.horarios.map((horario) => `
    <option value="${horario}">${sessao.sala} - ${sessao.formato} - ${horario}</option>
  `).join('');
  assentoSelecionado = '';
  renderMapaAssentos();
}

function assentosOcupadosDaSessao() {
  const chave = `${ticketMovie.value}-${ticketSession.value}`;
  const ocupadosBase = ['A3', 'A4', 'B7', 'C2', 'C9', 'D5', 'E1', 'E8', 'F4'];
  const extras = {
    '2-19:30': ['A8', 'B2', 'D9'],
    '3-20:50': ['A1', 'C6', 'F10'],
    '6-19:30': ['B4', 'C3', 'E7']
  };

  const noCarrinho = carrinho.filter((item) => item.sessaoChave === chave);
  return new Set([...(extras[chave] || []), ...ocupadosBase, ...noCarrinho.map((item) => item.assento)]);
}

function renderMapaAssentos() {
  const ocupados = assentosOcupadosDaSessao();
  const linhas = ['A', 'B', 'C', 'D', 'E', 'F'];
  const assentos = [];

  linhas.forEach((linha) => {
    for (let numero = 1; numero <= 10; numero += 1) {
      const codigo = `${linha}${numero}`;
      const estado = ocupados.has(codigo) ? 'occupied' : assentoSelecionado === codigo ? 'selected' : 'available';
      assentos.push(`<button class="seat ${estado}" type="button" data-seat="${codigo}" ${estado === 'occupied' ? 'disabled' : ''} aria-label="Fila ${linha}, poltrona ${numero}">${codigo}</button>`);
    }
  });

  ticketSeatMap.innerHTML = assentos.join('');
  selectedSeatText.textContent = assentoSelecionado
    ? `Assento ${assentoSelecionado}`
    : 'Nenhum assento selecionado';
}

function renderProdutos() {
  productList.innerHTML = produtos.map((produto) => `
    <div class="product-item">
      <span class="product-icon"><i data-lucide="${produto.icone}"></i></span>
      <div>
        <strong>${produto.nome}</strong>
        <small>${produto.descricao}</small>
      </div>
      <p>${formatarMoeda(produto.preco)}</p>
      <button type="button" data-product-id="${produto.id}" aria-label="Adicionar ${produto.nome}">
        <i data-lucide="plus"></i>
      </button>
    </div>
  `).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

function renderCarrinho() {
  if (!carrinho.length) {
    cartList.innerHTML = `
      <div class="cart-empty">
        <i data-lucide="shopping-cart"></i>
        <strong>Carrinho vazio</strong>
        <span>Adicione ingressos, pipoca ou combos para emitir a nota.</span>
      </div>
    `;
  } else {
    cartList.innerHTML = carrinho.map((item) => `
      <div class="cart-item">
        <div>
          <strong>${item.nome}</strong>
          <small>${item.descricao ? `${item.descricao} - ` : ''}${item.quantidade} x ${formatarMoeda(item.preco)}</small>
        </div>
        <span>${formatarMoeda(item.preco * item.quantidade)}</span>
        <button type="button" data-remove-id="${item.id}" aria-label="Remover ${item.nome}">
          <i data-lucide="minus"></i>
        </button>
      </div>
    `).join('');
  }

  cartTotal.textContent = formatarMoeda(totalCarrinho());

  if (window.lucide) {
    lucide.createIcons();
  }
}

function adicionarProduto(id) {
  const produto = produtos.find((item) => item.id === id);
  const itemCarrinho = carrinho.find((item) => item.id === id);

  if (itemCarrinho) {
    itemCarrinho.quantidade += 1;
  } else {
    carrinho.push({ ...produto, quantidade: 1 });
  }

  renderCarrinho();
}

function adicionarIngresso() {
  const sessao = sessoes.find((item) => item.id === Number(ticketMovie.value));
  const tipoSelecionado = ticketType.options[ticketType.selectedIndex];
  const assento = assentoSelecionado;

  if (!sessao || !ticketSession.value || !assento || assentosOcupadosDaSessao().has(assento)) {
    ticketFeedback.textContent = 'Escolha uma poltrona livre no mapa de assentos.';
    ticketFeedback.classList.remove('success');
    return;
  }

  carrinho.push({
    id: `ingresso-${ticketMovie.value}-${ticketSession.value}-${assento}`,
    sessaoChave: `${ticketMovie.value}-${ticketSession.value}`,
    assento,
    nome: `Ingresso - ${sessao.filme}`,
    descricao: `${sessao.sala} - ${sessao.formato} - ${ticketSession.value} - Assento ${assento} - ${tipoSelecionado.value}`,
    preco: Number(tipoSelecionado.dataset.price),
    quantidade: 1
  });

  ticketFeedback.textContent = `Ingresso adicionado: ${sessao.filme}, assento ${assento}.`;
  ticketFeedback.classList.add('success');
  assentoSelecionado = '';
  renderMapaAssentos();
  renderCarrinho();
}

function removerProduto(id) {
  const itemCarrinho = carrinho.find((item) => String(item.id) === String(id));
  if (!itemCarrinho) return;

  itemCarrinho.quantidade -= 1;
  carrinho = carrinho.filter((item) => item.quantidade > 0);
  if (itemCarrinho.sessaoChave) renderMapaAssentos();
  renderCarrinho();
}

function gerarNumeroNota() {
  const data = new Date();
  return `NF-${data.getFullYear()}${String(data.getMonth() + 1).padStart(2, '0')}${String(data.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
}

function emitirNota() {
  if (!usuarioAtual) {
    invoicePanel.innerHTML = '<div class="invoice-warning"><strong>Cadastre ou informe um usuario antes de emitir a nota.</strong></div>';
    return;
  }

  if (!carrinho.length) {
    invoicePanel.innerHTML = '<div class="invoice-warning"><strong>Adicione pelo menos um produto ao carrinho.</strong></div>';
    return;
  }

  const nota = gerarNumeroNota();
  const dataEmissao = new Date().toLocaleString('pt-BR');
  const itens = carrinho.map((item) => `
    <tr>
      <td>${item.nome}${item.descricao ? `<small>${item.descricao}</small>` : ''}</td>
      <td>${item.quantidade}</td>
      <td>${formatarMoeda(item.preco)}</td>
      <td>${formatarMoeda(item.preco * item.quantidade)}</td>
    </tr>
  `).join('');

  invoicePanel.innerHTML = `
    <div class="invoice-document">
      <div class="invoice-header">
        <div>
          <span>Nota fiscal</span>
          <h2>${nota}</h2>
        </div>
        <strong>${formatarMoeda(totalCarrinho())}</strong>
      </div>
      <div class="invoice-meta">
        <p><strong>Cliente:</strong> ${usuarioAtual.nome}</p>
        <p><strong>CPF:</strong> ${usuarioAtual.cpf}</p>
        <p><strong>E-mail:</strong> ${usuarioAtual.email}</p>
        <p><strong>Pagamento:</strong> ${paymentMethod.value}</p>
        <p><strong>Emissao:</strong> ${dataEmissao}</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Qtd.</th>
            <th>Unit.</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>${itens}</tbody>
      </table>
      <button class="secondary-action print-invoice" type="button" onclick="window.print()">
        Imprimir nota
      </button>
    </div>
  `;
}

cpfInput.addEventListener('input', () => {
  cpfInput.value = formatarCpf(cpfInput.value);
});

userForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const dados = new FormData(userForm);
  const nome = String(dados.get('nome')).trim();
  const cpf = String(dados.get('cpf')).trim();
  const email = String(dados.get('email')).trim();
  const senha = String(dados.get('senha')).trim();

  if (nome.length < 3 || somenteNumeros(cpf).length !== 11 || !email.includes('@') || senha.length < 6) {
    userFeedback.textContent = 'Preencha nome, CPF, e-mail e senha provisoria corretamente.';
    userFeedback.classList.remove('success');
    return;
  }

  usuarioAtual = { nome, cpf, email };
  userFeedback.textContent = `Usuario ${nome} pronto para a compra.`;
  userFeedback.classList.add('success');
});

productList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-product-id]');
  if (!button) return;
  adicionarProduto(Number(button.dataset.productId));
});

ticketMovie.addEventListener('change', renderHorariosIngresso);

ticketSession.addEventListener('change', () => {
  assentoSelecionado = '';
  renderMapaAssentos();
});

ticketSeatMap.addEventListener('click', (event) => {
  const button = event.target.closest('[data-seat]');
  if (!button || button.classList.contains('occupied')) return;

  assentoSelecionado = button.dataset.seat;
  renderMapaAssentos();
});

ticketForm.addEventListener('submit', (event) => {
  event.preventDefault();
  adicionarIngresso();
});

cartList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove-id]');
  if (!button) return;
  removerProduto(button.dataset.removeId);
});

issueInvoice.addEventListener('click', emitirNota);

employeeLogout.addEventListener('click', () => {
  localStorage.removeItem('visionFuncionarioLogado');
  localStorage.removeItem('visionFuncionarioNome');
  localStorage.removeItem('visionFuncionarioUnidade');
  window.location.href = 'funcionario-login.html';
});

renderSessoesIngresso();
renderProdutos();
renderCarrinho();

if (window.lucide) {
  lucide.createIcons();
}
