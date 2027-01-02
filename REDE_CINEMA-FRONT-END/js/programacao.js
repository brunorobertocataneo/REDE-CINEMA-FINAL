const API_URL = 'http://localhost:8080';
const UNIDADE_STORAGE_KEY = 'visionUnidadeSelecionada';

let unidades = [
  { id: 1, nome: 'Cacador', uf: 'SC', endereco: 'Avenida Dom Pedro II', bairro: 'Centro' },
  { id: 2, nome: 'Videira', uf: 'SC', endereco: 'Rua XV de Novembro', bairro: 'Centro' },
  { id: 3, nome: 'Fraiburgo', uf: 'SC', endereco: 'Avenida Rene Frey', bairro: 'Centro' },
  { id: 4, nome: 'Rio do Sul', uf: 'SC', endereco: 'Alameda Aristiliano Ramos', bairro: 'Centro' },
  { id: 5, nome: 'Curitibanos', uf: 'SC', endereco: 'Avenida Salomao Carneiro de Almeida', bairro: 'Centro' }
];

const detalhesFilmes = {
  'Planeta dos Macacos: O Reinado': { genero: 'Acao e Suspense', distribuidora: '20th Century Studios', trailer: 'https://www.youtube.com/results?search_query=Planeta+dos+Macacos+O+Reinado+trailer', elenco: 'Owen Teague, Freya Allan, Kevin Durand', roteiro: 'Josh Friedman, Rick Jaffa, Amanda Silver', direcao: 'Wes Ball' },
  'Divertida Mente 2': { genero: 'Animacao', distribuidora: 'Disney/Pixar', trailer: 'https://www.youtube.com/results?search_query=Divertida+Mente+2+trailer', elenco: 'Amy Poehler, Maya Hawke, Kensington Tallman', roteiro: 'Meg LeFauve, Dave Holstein', direcao: 'Kelsey Mann' },
  'Um Lugar Silencioso: Dia Um': { genero: 'Terror e Suspense', distribuidora: 'Paramount Pictures', trailer: 'https://www.youtube.com/results?search_query=Um+Lugar+Silencioso+Dia+Um+trailer', elenco: 'Lupita Nyongo, Joseph Quinn, Alex Wolff', roteiro: 'Michael Sarnoski', direcao: 'Michael Sarnoski' },
  'Bad Boys: Ate o Fim': { genero: 'Acao e Comedia', distribuidora: 'Sony Pictures', trailer: 'https://www.youtube.com/results?search_query=Bad+Boys+Ate+o+FIM+trailer', elenco: 'Will Smith, Martin Lawrence, Vanessa Hudgens', roteiro: 'Chris Bremner, Will Beall', direcao: 'Adil El Arbi, Bilall Fallah' },
  'Deadpool & Wolverine': { genero: 'Acao e Comedia', distribuidora: 'Marvel Studios', trailer: 'https://www.youtube.com/results?search_query=Deadpool+Wolverine+trailer', elenco: 'Ryan Reynolds, Hugh Jackman, Emma Corrin', roteiro: 'Rhett Reese, Paul Wernick, Shawn Levy', direcao: 'Shawn Levy' },
  'Jurassic Park III': { genero: 'Aventura e Ficcao', distribuidora: 'Universal Pictures', trailer: 'https://www.youtube.com/results?search_query=Jurassic+Park+III+trailer', elenco: 'Sam Neill, William H. Macy, Tea Leoni', roteiro: 'Peter Buchman, Alexander Payne, Jim Taylor', direcao: 'Joe Johnston' },
  'Carros': { genero: 'Animacao e Aventura', distribuidora: 'Disney/Pixar', trailer: 'https://www.youtube.com/results?search_query=Carros+trailer', elenco: 'Owen Wilson, Paul Newman, Bonnie Hunt', roteiro: 'Dan Fogelman, John Lasseter, Joe Ranft', direcao: 'John Lasseter' },
  'Todo Mundo em Panico 6': { genero: 'Comedia e Terror', distribuidora: 'Paramount Pictures', trailer: 'https://www.youtube.com/results?search_query=Todo+Mundo+em+Panico+6+trailer', elenco: 'Elenco ainda nao cadastrado', roteiro: 'Roteiro ainda nao cadastrado', direcao: 'Direcao ainda nao cadastrada' }
};

const filmeFallback = {
  id: 1,
  titulo: 'Planeta dos Macacos: O Reinado',
  classificacao: '14',
  duracao: '145 min.',
  genero: 'Acao e Suspense',
  distribuidora: '20th Century Studios',
  poster: 'assets/img/poster/planeta-dos-macacos-cartaz.jpeg',
  trailer: 'https://www.youtube.com/results?search_query=Planeta+dos+Macacos+O+Reinado+trailer',
  descricao: 'Uma nova era se inicia muitos anos apos o reinado de Cesar, em uma jornada que questiona passado, poder e sobrevivencia.',
  elenco: 'Owen Teague, Freya Allan, Kevin Durand',
  roteiro: 'Josh Friedman, Rick Jaffa, Amanda Silver',
  direcao: 'Wes Ball'
};

const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get('id')) || 1;
let unidadeAtual = unidades[0];

const horarios = ['15:05', '19:30', '21:35'];
let assentosSelecionados = new Set();
let filme = filmeFallback;
let sessoes = [];
let sessaoAtual = null;
let pedidoDeAssentos = 0;
let assentosDaSala = [];
let assentosDisponiveis = [];
let reservaConcluida = false;

const seatPanel = document.querySelector('#seatPanel');
const panelMovieTitle = document.querySelector('#panelMovieTitle');
const panelSessionInfo = document.querySelector('#panelSessionInfo');
const seatMap = document.querySelector('#seatMap');
const checkoutButton = document.querySelector('#checkoutButton');
const dateRow = document.querySelector('#dateRow');
const timeRow = document.querySelector('#timeRow');
const clientCheckout = document.querySelector('#clientCheckout');
const snackList = document.querySelector('#snackList');
const checkoutSummary = document.querySelector('#checkoutSummary');
const paymentMethod = document.querySelector('#paymentMethod');
const invoiceMini = document.querySelector('#invoiceMini');
const backToSeats = document.querySelector('#backToSeats');

const produtosBomboniere = [
  { id: 1, nome: 'Pipoca media', preco: 18.00 },
  { id: 2, nome: 'Pipoca grande', preco: 24.00 },
  { id: 3, nome: 'Refrigerante 500ml', preco: 10.00 },
  { id: 4, nome: 'Chocolate', preco: 8.50 },
  { id: 5, nome: 'Combo familia', preco: 69.90 }
];

let carrinhoProdutos = new Map();
let etapaCheckout = 'assentos';
function escapeHtml(valor = '') {
  return String(valor).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}


function normalizarTexto(valor = '') {
  return String(valor).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function obterUnidadeSalva() {
  let salva;
  try {
    salva = JSON.parse(localStorage.getItem(UNIDADE_STORAGE_KEY));
  } catch {
    // A unidade informada no endereço continua disponível.
  }

  const buscarNome = (nome) => nome && unidades.find(unidade =>
    normalizarTexto(unidade.nome) === normalizarTexto(nome));
  const buscarId = (id, campo) => id && unidades.find(unidade => unidade[campo] === Number(id));
  return buscarNome(params.get('unidade'))
    || buscarId(params.get('unidadeId'), 'dbId')
    || buscarId(params.get('unidadeId'), 'id')
    || buscarNome(salva?.nome || salva?.cidade)
    || buscarId(salva?.dbId, 'dbId')
    || buscarId(salva?.id, 'id')
    || unidades[0];
}

function salvarUnidadeAtual() {
  try {
    localStorage.setItem(UNIDADE_STORAGE_KEY, JSON.stringify(unidadeAtual));
  } catch {
    // A programação continua disponível na unidade atual.
  }
}

async function carregarUnidadesDaApi() {
  try {
    const resposta = await fetch(`${API_URL}/cadastros/unidades`);
    if (!resposta.ok) throw new Error('Unidades indisponiveis');
    const unidadesApi = await resposta.json();

    unidades = unidades.map((unidade) => {
      const encontrada = unidadesApi.find((api) => normalizarTexto(api.cidade) === normalizarTexto(unidade.nome));
      return encontrada ? {
        ...unidade,
        dbId: encontrada.idCinemaUnidade,
        endereco: encontrada.logradouro || unidade.endereco,
        bairro: encontrada.bairro || unidade.bairro,
        uf: encontrada.estado || unidade.uf,
        nomeFantasia: encontrada.nomeFantasia
      } : unidade;
    });
  } catch (erro) {
    // Mantem as unidades locais caso a API ainda esteja subindo.
  }

  unidadeAtual = obterUnidadeSalva();
  salvarUnidadeAtual();
}
function normalizarClassificacao(valor) {
  if (!valor) return 'L';
  return valor.toLowerCase() === 'livre' ? 'L' : valor;
}

function normalizarFilme(filmeApi) {
  const titulo = filmeApi.tituloBrasil || filmeApi.tituloOriginal || 'Filme sem titulo';
  const detalhes = detalhesFilmes[titulo] || {};

  return {
    id: filmeApi.idFilme,
    titulo,
    classificacao: normalizarClassificacao(filmeApi.classificacaoIndicativa),
    duracao: `${filmeApi.duracaoMinutos || 0} min.`,
    genero: filmeApi.generoDescricao || detalhes.genero || (filmeApi.generos || []).map((genero) => genero.nomeGenero).join(', ') || 'Genero nao informado',
    distribuidora: filmeApi.distribuidora || detalhes.distribuidora || 'Distribuicao nao informada',
    poster: filmeApi.imagemPoster || detalhes.poster || 'assets/img/poster/planeta-dos-macacos-cartaz.jpeg',
    trailer: detalhes.trailer || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${titulo} trailer`)}`,
    descricao: filmeApi.sinopse || 'Sinopse nao cadastrada.',
    elenco: filmeApi.elenco || detalhes.elenco || 'Elenco ainda nao cadastrado',
    roteiro: filmeApi.roteiro || detalhes.roteiro || 'Roteiro ainda nao cadastrado',
    direcao: filmeApi.direcao || detalhes.direcao || 'Direcao ainda nao cadastrada'
  };
}

async function carregarFilme() {
  try {
    const resposta = await fetch(`${API_URL}/filmes/${movieId}`);
    if (!resposta.ok) throw new Error('Filme nao encontrado');
    const dados = await resposta.json();
    filme = normalizarFilme(dados);
  } catch (erro) {
    filme = filmeFallback;
  }
}

async function carregarSessoes() {
  try {
    const query = new URLSearchParams({ filmeId: movieId });
    if (unidadeAtual.dbId) query.set('unidadeId', unidadeAtual.dbId);

    const resposta = await fetch(`${API_URL}/sessoes?${query.toString()}`);
    if (!resposta.ok) throw new Error('Sessoes nao encontradas');
    const dados = await resposta.json();
    const validas = Array.isArray(dados) ? dados.filter((sessao) =>
      sessao?.idSessao != null && sessao.sala &&
      typeof sessao.inicio === 'string' && Number.isFinite(Date.parse(sessao.inicio))
    ) : [];
    sessoes = unidadeAtual.dbId
      ? validas
      : validas.filter((sessao) => normalizarTexto(sessao.sala.unidade?.cidade) === normalizarTexto(unidadeAtual.nome));
  } catch (erro) {
    sessoes = [];
  }
}

async function carregarAssentos(sessao) {
  if (!sessao || !sessao.sala) {
    return [[], []];
  }

  const salaId = sessao.sala.idSala;
  const sessaoId = sessao.idSessao;

  try {
    const [todosResposta, disponiveisResposta] = await Promise.all([
      fetch(`${API_URL}/assentos?salaId=${salaId}`),
      fetch(`${API_URL}/assentos/disponiveis?salaId=${salaId}&sessaoId=${sessaoId}`)
    ]);

    if (!todosResposta.ok || !disponiveisResposta.ok) throw new Error('Assentos indisponiveis');
    return await Promise.all([todosResposta.json(), disponiveisResposta.json()]);
  } catch (erro) {
    return [[], []];
  }
}

function formatarHorario(dataHora) {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dataHora));
}

function formatarData(dataHora) {
  const data = new Date(dataHora);
  return montarDataAgenda(data, 3);
}

function inicioDoDia(data = new Date()) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function adicionarDias(data, dias) {
  const resultado = new Date(data);
  resultado.setDate(resultado.getDate() + dias);
  return resultado;
}

function montarDataAgenda(data, indice) {
  const rotulosFixos = ['Hoje', 'Amanha'];
  const diaSemana = rotulosFixos[indice] || new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(data);

  return {
    diaSemana,
    dia: new Intl.DateTimeFormat('pt-BR', { day: '2-digit' }).format(data),
    mes: new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(data).replace('.', ''),
    inicioDoDia: inicioDoDia(data).getTime()
  };
}

function gerarDatasAgenda(quantidade = 3) {
  const hoje = inicioDoDia();
  const dias = new Set(Array.from({ length: quantidade }, (_, index) => adicionarDias(hoje, index).getTime()));
  for (const sessao of sessoes) {
    if (!sessao.inicio) continue;
    const dia = inicioDoDia(new Date(sessao.inicio)).getTime();
    if (dia >= hoje.getTime()) dias.add(dia);
  }

  return [...dias].sort((a, b) => a - b).map((dia) => {
    const rotulo = dia === hoje.getTime() ? 0 : dia === adicionarDias(hoje, 1).getTime() ? 1 : 2;
    return montarDataAgenda(new Date(dia), rotulo);
  });
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor || 0);
}

function renderInformacoesFilme() {
  document.title = `${filme.titulo} | Vision Cinemas`;
  document.querySelector('#breadcrumbMovie').textContent = filme.titulo;
  document.querySelector('#programPoster').src = filme.poster;
  document.querySelector('#programPoster').alt = `Cartaz do filme ${filme.titulo}`;
  document.querySelector('#programTitle').textContent = filme.titulo;
  document.querySelector('#programTrailer').href = filme.trailer;
  document.querySelector('#programRating').textContent = filme.classificacao;
  document.querySelector('#programGenre').textContent = `Genero: ${filme.genero}`;
  document.querySelector('#programDuration').textContent = `Duracao: ${filme.duracao}`;
  document.querySelector('#programDistributor').textContent = `Distribuicao: ${filme.distribuidora}`;
  document.querySelector('#programDescription').textContent = filme.descricao;
  document.querySelector('#programCast').textContent = filme.elenco;
  document.querySelector('#programScript').textContent = filme.roteiro;
  document.querySelector('#programDirector').textContent = filme.direcao;
}

function renderDatasHorarios() {
  const datas = gerarDatasAgenda(3);
  dateRow.innerHTML = datas.map((data, index) => `
    <button class="date-card ${index === 0 ? 'active' : ''}" type="button"
        data-day="${data.inicioDoDia}" aria-pressed="${index === 0}">
      <small>${data.diaSemana}</small>
      <strong>${data.dia}</strong>
      <span>${data.mes}</span>
    </button>
  `).join('');
  renderHorariosDoDia(datas[0].inicioDoDia);
}

function renderHorariosDoDia(diaSelecionado) {
  const sessoesDoDia = sessoes.filter((sessao) =>
    sessao.inicio && inicioDoDia(new Date(sessao.inicio)).getTime() === diaSelecionado
  );
  const primeiraSessao = sessoesDoDia[0];
  const sala = primeiraSessao?.sala;
  const unidadeSessao = sala?.unidade;
  const endereco = unidadeSessao?.logradouro || unidadeAtual.endereco;
  const bairro = unidadeSessao?.bairro || unidadeAtual.bairro;

  document.querySelector('#programUnit').textContent = unidadeAtual.nome;
  document.querySelector('.schedule-heading p').innerHTML = `${escapeHtml(endereco)}<br>${escapeHtml(bairro)}`;
  document.querySelector('.room-block h3').textContent = sala
    ? `Sala ${sala.numeroSala} - ${primeiraSessao.idioma} - ${primeiraSessao.tipoExibicao}`
    : 'Sessões indisponíveis para esta data';

  const sessoesTela = sessoes.length
    ? sessoesDoDia.map((sessao) => ({ id: sessao.idSessao, horario: formatarHorario(sessao.inicio), sessao }))
    : horarios.map((horario) => ({ id: '', horario, sessao: null }));

  timeRow.innerHTML = sessoesTela.map((item) => `
    <button class="time-card" type="button" data-time="${item.horario}" data-session-id="${item.id}">
      <small>${item.id ? 'Comprar' : 'Horario'}</small>
      <strong>${item.horario}</strong>
    </button>
  `).join('');
}

function obterAssentoPorCodigo(codigo) {
  return assentosDaSala.find((assento) => `${assento.fila}${assento.numero}` === codigo);
}

function obterUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem('usuarioLogado'));
  } catch (erro) {
    return null;
  }
}

function exigirLoginParaCompra() {
  const usuario = obterUsuarioLogado();
  if (usuario && usuario.idUsuario) {
    return true;
  }

  const consulta = new URLSearchParams({ id: movieId, unidade: unidadeAtual.nome });
  if (unidadeAtual.dbId) consulta.set('unidadeId', unidadeAtual.dbId);
  const retorno = encodeURIComponent(`programacao.html?${consulta}`);
  window.location.href = `login.html?redirect=${retorno}`;
  return false;
}

function renderAssentos() {
  const foco = document.activeElement;
  const codigoEmFoco = seatMap.contains(foco) ? foco.dataset.seat : null;
  const disponiveis = new Set(assentosDisponiveis.map((assento) => assento.idAssento));
  const baseAssentos = assentosDaSala.length
    ? assentosDaSala
    : ['A', 'B', 'C', 'D', 'E', 'F'].flatMap((fila) =>
        Array.from({ length: 10 }, (_, index) => ({ idAssento: `${fila}${index + 1}`, fila, numero: index + 1 }))
      );

  const assentos = baseAssentos.map((assento) => {
    const codigo = `${assento.fila}${assento.numero}`;
    const livre = assentosDaSala.length ? disponiveis.has(assento.idAssento) : true;
    const estado = !livre ? 'occupied' : assentosSelecionados.has(codigo) ? 'selected' : 'available';
    return `<button class="seat ${estado}" type="button" data-seat="${codigo}" data-seat-id="${assento.idAssento}" ${estado === 'occupied' ? 'disabled' : `aria-pressed="${estado === 'selected'}"`} aria-label="Fila ${assento.fila}, poltrona ${assento.numero}">${codigo}</button>`;
  });

  seatMap.innerHTML = assentos.join('');
  if (codigoEmFoco) {
    const novoBotao = [...seatMap.querySelectorAll('button:not(:disabled)')]
      .find(botao => botao.dataset.seat === codigoEmFoco);
    novoBotao?.focus();
  }
  const assentosTexto = Array.from(assentosSelecionados).sort().join(', ');
  checkoutButton.textContent = assentosSelecionados.size
    ? `Continuar compra - Assento${assentosSelecionados.size > 1 ? 's' : ''} ${assentosTexto}`
    : 'Continuar compra';
}

function calcularTotais() {
  const qtdIngressos = assentosSelecionados.size;
  const valorIngresso = Number(sessaoAtual?.valorBase || 32);
  const subtotalIngressos = qtdIngressos * valorIngresso;
  const produtos = Array.from(carrinhoProdutos.values());
  const subtotalProdutos = produtos.reduce((total, item) => total + item.preco * item.quantidade, 0);

  return {
    qtdIngressos,
    valorIngresso,
    subtotalIngressos,
    produtos,
    subtotalProdutos,
    total: subtotalIngressos + subtotalProdutos
  };
}

function renderProdutosCheckout() {
  snackList.innerHTML = produtosBomboniere.map((produto) => {
    const item = carrinhoProdutos.get(produto.id);
    const quantidade = item?.quantidade || 0;

    return `
      <div class="snack-item">
        <div>
          <strong>${produto.nome}</strong>
          <small>${formatarMoeda(produto.preco)}</small>
        </div>
        <div class="qty-control">
          <button type="button" data-snack-minus="${produto.id}" aria-label="Remover ${produto.nome}">-</button>
          <span>${quantidade}</span>
          <button type="button" data-snack-plus="${produto.id}" aria-label="Adicionar ${produto.nome}">+</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderResumoCheckout() {
  const totais = calcularTotais();
  const produtosResumo = totais.produtos.length
    ? totais.produtos.map((item) => `<span>${item.quantidade}x ${item.nome}</span><strong>${formatarMoeda(item.preco * item.quantidade)}</strong>`).join('')
    : '<span>Bomboniere</span><strong>Sem itens</strong>';

  checkoutSummary.innerHTML = `
    <div><span>Ingressos (${totais.qtdIngressos})</span><strong>${formatarMoeda(totais.subtotalIngressos)}</strong></div>
    <div>${produtosResumo}</div>
    <div class="checkout-total"><span>Total</span><strong>${formatarMoeda(totais.total)}</strong></div>
  `;
}

function abrirCheckoutPagamento() {
  if (!assentosSelecionados.size) {
    checkoutButton.textContent = 'Selecione pelo menos um assento';
    return;
  }

  etapaCheckout = 'pagamento';
  clientCheckout.hidden = false;
  seatMap.hidden = true;
  document.querySelector('.seat-legend').hidden = true;
  invoiceMini.hidden = true;
  renderProdutosCheckout();
  renderResumoCheckout();
  checkoutButton.textContent = 'Pagar e emitir nota';
}

function voltarParaAssentos() {
  etapaCheckout = 'assentos';
  clientCheckout.hidden = true;
  seatMap.hidden = false;
  document.querySelector('.seat-legend').hidden = false;
  renderAssentos();
}

const botaoFecharPainel = document.querySelector('.close-panel');
let acionadorDoPainel = null;

async function abrirPainelSessao(horario, sessaoId, acionador) {
  if (!exigirLoginParaCompra()) return;

  const pedido = ++pedidoDeAssentos;
  assentosSelecionados = new Set();
  carrinhoProdutos = new Map();
  etapaCheckout = 'assentos';
  reservaConcluida = false;
  checkoutButton.onclick = null;
  clientCheckout.hidden = true;
  seatMap.hidden = false;
  document.querySelector('.seat-legend').hidden = false;
  invoiceMini.hidden = true;
  sessaoAtual = sessoes.find((sessao) => sessao.idSessao === Number(sessaoId)) || sessoes.find((sessao) => formatarHorario(sessao.inicio) === horario) || sessoes[0] || null;
  const [todosAssentos, assentosLivres] = await carregarAssentos(sessaoAtual);
  if (pedido !== pedidoDeAssentos) return;

  assentosDaSala = todosAssentos;
  assentosDisponiveis = assentosLivres;

  const sala = sessaoAtual?.sala;
  const unidade = sala?.unidade;
  panelMovieTitle.textContent = filme.titulo;
  panelSessionInfo.textContent = sessaoAtual
    ? `Sala ${sala.numeroSala} - ${sessaoAtual.idioma} - ${sessaoAtual.tipoExibicao} - ${horario} - ${unidade?.cidade || unidadeAtual.nome}`
    : `Sala 2 - Dublado - 2D - ${horario} - Unidade ${unidadeAtual.nome}`;
  renderAssentos();
  seatPanel.classList.add('open');
  seatPanel.setAttribute('aria-hidden', 'false');
  acionadorDoPainel = acionador;
  botaoFecharPainel.focus();
}

function fecharPainelSessao() {
  pedidoDeAssentos++;
  seatPanel.classList.remove('open');
  seatPanel.setAttribute('aria-hidden', 'true');
  if (acionadorDoPainel?.isConnected) acionadorDoPainel.focus();
  acionadorDoPainel = null;
}

dateRow.addEventListener('click', (event) => {
  const button = event.target.closest('[data-day]');
  if (!button) return;

  dateRow.querySelectorAll('[data-day]').forEach((dateButton) => {
    const selecionado = dateButton === button;
    dateButton.classList.toggle('active', selecionado);
    dateButton.setAttribute('aria-pressed', String(selecionado));
  });
  renderHorariosDoDia(Number(button.dataset.day));
});

timeRow.addEventListener('click', (event) => {
  const button = event.target.closest('[data-time]');
  if (!button) return;
  abrirPainelSessao(button.dataset.time, button.dataset.sessionId, button);
});

seatMap.addEventListener('click', (event) => {
  const button = event.target.closest('[data-seat]');
  if (!button || button.classList.contains('occupied')) return;
  const codigo = button.dataset.seat;

  if (assentosSelecionados.has(codigo)) {
    assentosSelecionados.delete(codigo);
  } else {
    assentosSelecionados.add(codigo);
  }

  renderAssentos();
});

botaoFecharPainel.addEventListener('click', fecharPainelSessao);

seatPanel.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && seatPanel.classList.contains('open')) {
    event.preventDefault();
    fecharPainelSessao();
  }
});

seatPanel.addEventListener('click', (event) => {
  if (event.target === seatPanel) {
    fecharPainelSessao();
  }
});

checkoutButton.addEventListener('click', () => {
  if (etapaCheckout === 'assentos') {
    abrirCheckoutPagamento();
    return;
  }

  finalizarCompra();
});

backToSeats.addEventListener('click', voltarParaAssentos);

snackList.addEventListener('click', (event) => {
  const plus = event.target.closest('[data-snack-plus]');
  const minus = event.target.closest('[data-snack-minus]');
  const id = Number(plus?.dataset.snackPlus || minus?.dataset.snackMinus);
  if (!id) return;

  const controle = plus || minus;
  const restaurarFoco = document.activeElement === controle;
  const produto = produtosBomboniere.find((item) => item.id === id);
  const atual = carrinhoProdutos.get(id) || { ...produto, quantidade: 0 };
  atual.quantidade += plus ? 1 : -1;

  if (atual.quantidade <= 0) {
    carrinhoProdutos.delete(id);
  } else {
    carrinhoProdutos.set(id, atual);
  }

  renderProdutosCheckout();
  renderResumoCheckout();
  if (restaurarFoco) {
    const atributo = plus ? 'data-snack-plus' : 'data-snack-minus';
    snackList.querySelector(`[${atributo}="${id}"]`)?.focus();
  }
});

function salvarNotaLocal(nota) {
  try {
    const salvas = JSON.parse(localStorage.getItem('notasFiscais') || '[]');
    const notas = Array.isArray(salvas) ? salvas : [];
    localStorage.setItem('notasFiscais', JSON.stringify([nota, ...notas].slice(0, 20)));
  } catch {
    // A compra já foi confirmada, e o recibo ainda pode ser exibido na página.
  }
}

function gerarNumeroNota() {
  return `NF-${Date.now().toString().slice(-8)}`;
}

function renderNotaFiscal(nota) {
  invoiceMini.hidden = false;
  invoiceMini.innerHTML = `
    <div class="invoice-mini-top">
      <span>Nota fiscal</span>
      <strong>${nota.numero}</strong>
    </div>
    <p><strong>Cliente:</strong> ${nota.cliente}</p>
    <p><strong>Filme:</strong> ${nota.filme}</p>
    <p><strong>Assentos:</strong> ${nota.assentos.join(', ')}</p>
    <p><strong>Pagamento:</strong> ${nota.pagamento}</p>
    <div class="invoice-mini-items">
      ${nota.itens.map((item) => `<span>${item.quantidade}x ${item.nome}</span><strong>${formatarMoeda(item.subtotal)}</strong>`).join('')}
    </div>
    <div class="invoice-mini-total"><span>Total pago</span><strong>${formatarMoeda(nota.total)}</strong></div>
    <button type="button" class="mini-link print-note" onclick="window.print()">Imprimir nota</button>
  `;
}

async function finalizarCompra() {
  if (reservaConcluida) {
    window.location.href = 'meus-ingressos.html';
    return;
  }

  if (!exigirLoginParaCompra()) return;
  const usuario = obterUsuarioLogado();

  if (!assentosSelecionados.size) {
    checkoutButton.textContent = 'Selecione pelo menos um assento';
    return;
  }

  if (checkoutButton.disabled) return;
  checkoutButton.disabled = true;
  checkoutButton.textContent = 'Processando pagamento...';

  try {
    if (!sessaoAtual) {
      await carregarSessoes();
      sessaoAtual = sessoes[0] || null;
    }

    if (!sessaoAtual) {
      checkoutButton.textContent = 'Sessao indisponivel. Recarregue a pagina';
      return;
    }

    if (!assentosDaSala.length || typeof assentosDaSala[0]?.idAssento !== 'number') {
      [assentosDaSala, assentosDisponiveis] = await carregarAssentos(sessaoAtual);
    }

    const totais = calcularTotais();
    const codigosAssentos = Array.from(assentosSelecionados);
    const itensNota = [
      ...codigosAssentos.map((codigo) => ({
        nome: `Ingresso ${codigo}`,
        quantidade: 1,
        subtotal: totais.valorIngresso
      })),
      ...totais.produtos.map((item) => ({
        nome: item.nome,
        quantidade: item.quantidade,
        subtotal: item.preco * item.quantidade
      }))
    ];

    for (const codigo of assentosSelecionados) {
      const assento = obterAssentoPorCodigo(codigo);
      if (!assento) throw new Error('Assento nao encontrado');

      const resposta = await fetch(`${API_URL}/ingressos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idSessao: sessaoAtual.idSessao,
          idAssento: assento.idAssento,
          idUsuario: usuario.idUsuario,
          valorPago: sessaoAtual.valorBase || 32
        })
      });

      if (!resposta.ok) {
        const mensagem = await resposta.text();
        throw new Error(mensagem || 'Nao foi possivel reservar');
      }
    }

    const nota = {
      numero: gerarNumeroNota(),
      cliente: usuario.nome,
      filme: filme.titulo,
      sessao: sessaoAtual.inicio,
      sala: sessaoAtual.sala?.numeroSala,
      unidade: sessaoAtual.sala?.unidade?.nomeFantasia || `Grupo Cine ${unidadeAtual.nome}`,
      assentos: codigosAssentos,
      pagamento: paymentMethod.value,
      itens: itensNota,
      total: totais.total,
      emitidaEm: new Date().toISOString()
    };

    salvarNotaLocal(nota);
    assentosSelecionados = new Set();
    [assentosDaSala, assentosDisponiveis] = await carregarAssentos(sessaoAtual);
    renderNotaFiscal(nota);
    checkoutButton.textContent = 'Compra finalizada - Ver meus ingressos';
    reservaConcluida = true;
  } catch (erro) {
    checkoutButton.textContent = erro.message || 'Erro ao finalizar compra';
  } finally {
    checkoutButton.disabled = false;
  }
}

async function iniciar() {
  await carregarFilme();
  await carregarSessoes();
  renderInformacoesFilme();
  renderDatasHorarios();

  if (window.lucide) {
    lucide.createIcons();
  }
}

iniciar();





