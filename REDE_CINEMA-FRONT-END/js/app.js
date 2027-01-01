const API_URL = 'http://localhost:8080';
const UNIDADE_STORAGE_KEY = 'visionUnidadeSelecionada';
const SHOWCASE_STORAGE_KEY = 'visionVitrinePersonalizada';

let unidades = [
  { id: 1, nome: 'Cacador', uf: 'SC', telefone: '(49) 3567-1100', email: 'cacador@grupocine.com', endereco: 'Avenida Dom Pedro II', bairro: 'Centro' },
  { id: 2, nome: 'Videira', uf: 'SC', telefone: '(49) 3533-2200', email: 'videira@grupocine.com', endereco: 'Rua XV de Novembro', bairro: 'Centro' },
  { id: 3, nome: 'Fraiburgo', uf: 'SC', telefone: '(49) 3246-3300', email: 'fraiburgo@grupocine.com', endereco: 'Avenida Rene Frey', bairro: 'Centro' },
  { id: 4, nome: 'Rio do Sul', uf: 'SC', telefone: '(47) 3521-4400', email: 'riodosul@grupocine.com', endereco: 'Alameda Aristiliano Ramos', bairro: 'Centro' },
  { id: 5, nome: 'Curitibanos', uf: 'SC', telefone: '(49) 3245-5500', email: 'curitibanos@grupocine.com', endereco: 'Avenida Salomao Carneiro de Almeida', bairro: 'Centro' }
];

const detalhesFilmes = {
  'Planeta dos Macacos: O Reinado': { subtitulo: 'Acao e Suspense', genero: 'Acao e Suspense', distribuidora: '20th Century Studios', showcase: 'assets/img/showcase/planeta-dos-macacos.png', posicao: 'center top', tamanho: 'cover', trailer: 'https://www.youtube.com/results?search_query=Planeta+dos+Macacos+O+Reinado+trailer', cor: 'linear-gradient(145deg, #263f34, #0b1214 58%, #0c0d0f)' },
  'Divertida Mente 2': { subtitulo: 'Animacao', genero: 'Animacao', distribuidora: 'Disney/Pixar', showcase: 'assets/img/showcase/mcqueen.png', posicao: '76% 58%', tamanho: 'auto 128%', trailer: 'https://www.youtube.com/results?search_query=Divertida+Mente+2+trailer', cor: 'linear-gradient(145deg, #6b24d8, #1a63df 50%, #0cc5c8)' },
  'Um Lugar Silencioso: Dia Um': { subtitulo: 'Terror e Suspense', genero: 'Terror e Suspense', distribuidora: 'Paramount Pictures', showcase: 'assets/img/showcase/espinossauro.png', posicao: '72% center', tamanho: 'auto 118%', trailer: 'https://www.youtube.com/results?search_query=Um+Lugar+Silencioso+Dia+Um+trailer', cor: 'linear-gradient(145deg, #dfc085, #2d322e 42%, #060707)' },
  'Bad Boys: Ate o Fim': { subtitulo: 'Acao', genero: 'Acao e Comedia', distribuidora: 'Sony Pictures', showcase: 'assets/img/showcase/badboys.png', posicao: 'center top', tamanho: 'cover', trailer: 'https://www.youtube.com/results?search_query=Bad+Boys+Ate+o+Fim+trailer', cor: 'linear-gradient(145deg, #23314b, #10141a 58%, #08090c)' },
  'Deadpool & Wolverine': { subtitulo: 'Acao', genero: 'Acao e Comedia', distribuidora: 'Marvel Studios', posicao: 'center top', tamanho: 'cover', trailer: 'https://www.youtube.com/results?search_query=Deadpool+Wolverine+trailer', cor: 'linear-gradient(145deg, #7d1418, #171717 58%, #090909)' },
  'Jurassic Park III': { subtitulo: 'Aventura', genero: 'Aventura e Ficcao', distribuidora: 'Universal Pictures', posicao: '72% center', tamanho: 'auto 118%', trailer: 'https://www.youtube.com/results?search_query=Jurassic+Park+III+trailer', cor: 'linear-gradient(145deg, #233a2b, #111712 58%, #070907)' },
  'Carros': { subtitulo: 'Animacao', genero: 'Animacao e Aventura', distribuidora: 'Disney/Pixar', posicao: '76% 58%', tamanho: 'auto 128%', trailer: 'https://www.youtube.com/results?search_query=Carros+trailer', cor: 'linear-gradient(145deg, #b32121, #1b2433 58%, #07080a)' },
  'Todo Mundo em Panico 6': { subtitulo: 'Comedia', genero: 'Comedia e Terror', distribuidora: 'Paramount Pictures', posicao: 'center top', tamanho: 'cover', trailer: 'https://www.youtube.com/results?search_query=Todo+Mundo+em+Panico+6+trailer', cor: 'linear-gradient(145deg, #3b1c41, #141218 58%, #08070a)' }
};

const ordemCarrossel = [
  'Planeta dos Macacos: O Reinado',
  'Carros',
  'Jurassic Park III',
  'Bad Boys: Ate o Fim'
];
const filmesFallback = [
  { id: 1, titulo: 'Planeta dos Macacos', classificacao: '14', duracao: '145 min.', genero: 'Acao e Suspense', poster: 'assets/img/poster/planeta-dos-macacos-cartaz.jpeg', trailer: 'https://www.youtube.com/results?search_query=Planeta+dos+Macacos+O+Reinado+trailer', descricao: 'Uma nova era se inicia muitos anos apos o reinado de Cesar.' },
  { id: 2, titulo: 'Divertida Mente 2', classificacao: 'L', duracao: '96 min.', genero: 'Animacao', poster: 'assets/img/poster/divertida-mente-2.jpeg', trailer: 'https://www.youtube.com/results?search_query=Divertida+Mente+2+trailer', descricao: 'Novas emocoes chegam para transformar a vida de Riley.' },
  { id: 3, titulo: 'Um Lugar Silencioso: Dia Um', classificacao: '14', duracao: '99 min.', genero: 'Terror e Suspense', poster: 'assets/img/poster/um-lugar-silencioso-dia-um-cartaz.jpeg', trailer: 'https://www.youtube.com/results?search_query=Um+Lugar+Silencioso+Dia+Um+trailer', descricao: 'No primeiro dia da invasao, qualquer som pode ser fatal.' }
];

let filmes = [];
let destaques = [];
let unidadeAtual = obterUnidadeSalva();
let destaqueAtual = 0;
let destaqueTimer;
let animandoDestaque = false;

const heroBackdrop = document.querySelector('#heroBackdrop');
const heroContent = document.querySelector('.hero-content');
const heroKicker = document.querySelector('#heroKicker');
const heroTitle = document.querySelector('#heroTitle');
const heroCopy = document.querySelector('#heroCopy');
const heroDots = document.querySelector('#heroDots');
const heroPrev = document.querySelector('#heroPrev');
const heroNext = document.querySelector('#heroNext');
const unitOptions = document.querySelector('#unitOptions');
const movieRow = document.querySelector('#movieRow');
const currentUnitLabel = document.querySelector('#currentUnitLabel');
const unitTrigger = document.querySelector('.unit-trigger');
const headerUnitMenu = document.querySelector('#headerUnitMenu');
const headerUnitDropdown = document.querySelector('#headerUnitDropdown');

function escapeHtml(valor = '') {
  return String(valor).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}


function normalizarTexto(valor = '') {
  return String(valor).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function obterUnidadeSalva() {
  try {
    const salva = JSON.parse(localStorage.getItem(UNIDADE_STORAGE_KEY));
    const nomeSalvo = normalizarTexto(salva?.nome || salva?.cidade);
    return unidades.find((unidade) => normalizarTexto(unidade.nome) === nomeSalvo) || unidades[0];
  } catch (erro) {
    return unidades[0];
  }
}

function salvarUnidadeSelecionada(unidade) {
  try {
    localStorage.setItem(UNIDADE_STORAGE_KEY, JSON.stringify(unidade));
  } catch {
    // A seleção continua disponível nesta página.
  }
  window.dispatchEvent(new CustomEvent('vision:unidade-alterada', { detail: unidade }));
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
    unidadeAtual = obterUnidadeSalva();
  } catch (erro) {
    unidadeAtual = obterUnidadeSalva();
  }
}

function criarLinkProgramacao(filme) {
  const params = new URLSearchParams({ id: filme.id, unidade: unidadeAtual.nome });
  if (unidadeAtual.dbId || unidadeAtual.id) {
    params.set('unidadeId', unidadeAtual.dbId || unidadeAtual.id);
  }
  return `programacao.html?${params.toString()}`;
}
function normalizarClassificacao(valor) {
  if (!valor) return 'L';
  return valor.toLowerCase() === 'livre' ? 'L' : valor;
}

function normalizarFilme(filmeApi) {
  const titulo = filmeApi.tituloBrasil || filmeApi.tituloOriginal || 'Filme sem titulo';
  const detalhes = detalhesFilmes[titulo] || {};
  const classificacao = normalizarClassificacao(filmeApi.classificacaoIndicativa);

  return {
    id: filmeApi.idFilme,
    titulo,
    subtitulo: detalhes.subtitulo || 'Em cartaz',
    classificacao,
    duracao: `${filmeApi.duracaoMinutos || 0} min.`,
    genero: filmeApi.generoDescricao || detalhes.genero || (filmeApi.generos || []).map((genero) => genero.nomeGenero).join(', ') || 'Genero nao informado',
    distribuidora: filmeApi.distribuidora || detalhes.distribuidora || 'Distribuicao nao informada',
    poster: filmeApi.imagemPoster || detalhes.poster || '',
    showcase: detalhes.showcase || (filmeApi.imagemDestaque?.includes('/showcase/') ? filmeApi.imagemDestaque : '') || '',
    posicao: detalhes.posicao || 'center top',
    tamanho: detalhes.tamanho || 'cover',
    cor: detalhes.cor || 'linear-gradient(145deg, #20252b, #111418 58%, #0b0d10)',
    trailer: detalhes.trailer || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${titulo} trailer`)}`,
    descricao: filmeApi.sinopse || 'Sinopse nao cadastrada.'
  };
}

async function carregarFilmes() {
  try {
    const resposta = await fetch(`${API_URL}/filmes`);
    if (!resposta.ok) throw new Error('API indisponivel');
    const dados = await resposta.json();
    const filmesDaApi = dados.map(normalizarFilme);
    const filmesComImagem = filmesDaApi.filter((filme) => filme.poster || filme.showcase);
    filmes = filmesComImagem.length ? filmesComImagem : filmesFallback;
  } catch (erro) {
    filmes = filmesFallback;
  }

  const filmesParaDestaque = ordemCarrossel
    .map((titulo) => filmes.find((filme) => filme.titulo === titulo && filme.showcase))
    .filter(Boolean);

  const vitrinePersonalizada = carregarVitrinePersonalizada();
  if (vitrinePersonalizada?.length) {
    destaques = vitrinePersonalizada;
    return;
  }

  const filmesDaVitrine = filmesParaDestaque.length
    ? filmesParaDestaque
    : filmes.filter((filme) => filme.showcase || filme.poster);
  destaques = filmesDaVitrine.slice(0, 4).map((filme, index) => ({
    kicker: index === 0 ? 'Em cartaz' : filme.subtitulo,
    titulo: escapeHtml(filme.titulo).replace(': ', '<br>'),
    descricao: filme.descricao,
    imagem: filme.showcase || filme.poster,
    posicao: filme.posicao,
    tamanho: filme.tamanho
  }));
}


function carregarVitrinePersonalizada() {
  try {
    const salva = JSON.parse(localStorage.getItem(SHOWCASE_STORAGE_KEY));
    if (!Array.isArray(salva) || !salva.length) return null;

    return salva
      .filter((slide) => slide && slide.imagem && slide.titulo)
      .slice(0, 4)
      .map((slide) => ({
        kicker: slide.kicker || 'Em cartaz',
        titulo: escapeHtml(slide.titulo || 'Filme em destaque').replace(/\n/g, '<br>'),
        descricao: slide.descricao || 'Confira este destaque na Vision Cinemas.',
        imagem: slide.imagem,
        posicao: slide.posicao || 'center top',
        tamanho: slide.tamanho || 'cover'
      }));
  } catch {
    return null;
  }
}
function aplicarDestaque(index) {
  if (!destaques.length) return;
  destaqueAtual = index;
  const destaque = destaques[destaqueAtual];

  heroBackdrop.style.setProperty('--hero-image', `url('${destaque.imagem}')`);
  heroBackdrop.innerHTML = destaque.imagem ? `<img class="hero-visual" src="${escapeHtml(destaque.imagem)}" alt="">` : '';
  heroBackdrop.style.setProperty('--hero-position', destaque.posicao || 'center top');
  heroBackdrop.style.setProperty('--hero-size', destaque.tamanho || 'cover');
  heroKicker.textContent = destaque.kicker;
  heroTitle.innerHTML = destaque.titulo;
  heroCopy.textContent = destaque.descricao;

  if (heroDots.childElementCount !== destaques.length) {
    heroDots.innerHTML = destaques.map((_, dotIndex) => `
      <button type="button" data-slide="${dotIndex}" aria-label="Mostrar destaque ${dotIndex + 1}"></button>
    `).join('');
  }

  heroDots.querySelectorAll('[data-slide]').forEach((button) => {
    const ativo = Number(button.dataset.slide) === destaqueAtual;
    button.classList.toggle('active', ativo);
    if (ativo) {
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function renderDestaque(index = 0, animar = true) {
  if (!animar) {
    aplicarDestaque(index);
    return;
  }

  if (animandoDestaque || index === destaqueAtual) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    aplicarDestaque(index);
    return;
  }
  animandoDestaque = true;

  heroContent.classList.add('is-leaving');
  heroBackdrop.classList.add('is-changing');

  window.setTimeout(() => {
    aplicarDestaque(index);
    heroContent.classList.remove('is-leaving');
    heroContent.classList.add('is-entering');
    heroBackdrop.classList.remove('is-changing');

    window.setTimeout(() => {
      heroContent.classList.remove('is-entering');
      animandoDestaque = false;
    }, 360);
  }, 220);
}

function proximoDestaque() {
  renderDestaque((destaqueAtual + 1) % destaques.length);
}

function destaqueAnterior() {
  renderDestaque((destaqueAtual - 1 + destaques.length) % destaques.length);
}

function reiniciarTimerDestaque() {
  window.clearInterval(destaqueTimer);
  if (!document.hidden && destaques.length > 1) {
    destaqueTimer = window.setInterval(proximoDestaque, 6000);
  }
}

function criarBotaoUnidade(unidade, classe = 'unit-option') {
  return `
    <button class="${classe} ${unidade.id === unidadeAtual.id ? 'active' : ''}" type="button" data-unit-id="${unidade.id}">
      <span class="icon-pin"></span>
      <span><strong>${escapeHtml(unidade.nome)}</strong><small>${escapeHtml(unidade.uf)}</small></span>
    </button>
  `;
}

function renderUnidades() {
  if (currentUnitLabel) currentUnitLabel.textContent = unidadeAtual.nome;
  if (unitOptions) unitOptions.innerHTML = unidades.map((unidade) => criarBotaoUnidade(unidade)).join('');
  if (headerUnitDropdown) headerUnitDropdown.innerHTML = unidades.map((unidade) => criarBotaoUnidade(unidade, 'unit-dropdown-option')).join('');
}

function escolherUnidadePorId(id) {
  unidadeAtual = unidades.find((unidade) => unidade.id === Number(id)) || unidadeAtual;
  salvarUnidadeSelecionada(unidadeAtual);
  renderUnidades();
  renderFilmes();
}

function fecharMenuUnidade() {
  headerUnitMenu?.classList.remove('open');
  unitTrigger?.setAttribute('aria-expanded', 'false');
}

function renderFilmes() {
  movieRow.innerHTML = filmes.map((filme) => `
    <article class="movie-item">
      <div class="movie-card ${filme.poster ? 'has-poster' : ''}" style="--poster-bg: ${filme.poster ? `url('${filme.poster}')` : filme.cor}; --rating-bg: ${filme.classificacao === 'L' ? '#17b759' : '#f15a24'}">
        ${filme.poster ? `<img class="movie-poster-img" src="${escapeHtml(filme.poster)}" alt="Cartaz do filme ${escapeHtml(filme.titulo)}">` : ''}
        <span class="rating">${escapeHtml(filme.classificacao)}</span>
        <div class="movie-overlay">
          <a href="${criarLinkProgramacao(filme)}" class="overlay-link">
            <i data-lucide="info"></i>
            Informacoes
          </a>
          <a href="${filme.trailer}" target="_blank" rel="noopener" class="overlay-link">
            <i data-lucide="play-circle"></i>
            Assistir trailer
          </a>
        </div>
      </div>
      <div class="movie-info">
        <h3>${escapeHtml(filme.titulo)}</h3>
        <div class="movie-facts">
          <span class="rating small">${escapeHtml(filme.classificacao)}</span>
          <span>${escapeHtml(filme.duracao)}</span>
        </div>
        <p>${escapeHtml(filme.genero)}</p>
        <a class="ticket-button" href="${criarLinkProgramacao(filme)}">Garanta seu ingresso</a>
      </div>
    </article>
  `).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

if (unitTrigger) unitTrigger.addEventListener('click', (event) => {
  event.stopPropagation();
  const aberto = headerUnitMenu?.classList.toggle('open');
  unitTrigger.setAttribute('aria-expanded', aberto ? 'true' : 'false');
});

[unitOptions, headerUnitDropdown].forEach((container) => {
  if (!container) return;
  container.addEventListener('click', (event) => {
    const button = event.target.closest('[data-unit-id]');
    if (!button) return;
    escolherUnidadePorId(button.dataset.unitId);
    fecharMenuUnidade();
    if (container === headerUnitDropdown) unitTrigger?.focus();
    else container.querySelector(`[data-unit-id="${unidadeAtual.id}"]`)?.focus();
  });
});

document.addEventListener('click', (event) => {
  if (!headerUnitMenu?.contains(event.target)) fecharMenuUnidade();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !headerUnitMenu?.classList.contains('open')) return;
  const focoNoMenu = headerUnitMenu.contains(document.activeElement);
  fecharMenuUnidade();
  if (focoNoMenu) unitTrigger?.focus();
});

document.addEventListener('visibilitychange', reiniciarTimerDestaque);

heroDots.addEventListener('click', (event) => {
  const button = event.target.closest('[data-slide]');
  if (!button) return;

  renderDestaque(Number(button.dataset.slide));
  reiniciarTimerDestaque();
});

heroPrev.addEventListener('click', () => {
  destaqueAnterior();
  reiniciarTimerDestaque();
});

heroNext.addEventListener('click', () => {
  proximoDestaque();
  reiniciarTimerDestaque();
});

async function iniciar() {
  await carregarFilmes();
  renderDestaque(0, false);
  reiniciarTimerDestaque();
  renderUnidades();
  renderFilmes();

  if (window.lucide) {
    lucide.createIcons();
  }
}

iniciar();







