const API_URL = 'http://localhost:8080';

if (localStorage.getItem('visionFuncionarioLogado') !== 'true') {
  window.location.replace('funcionario-login.html');
}

const form = document.querySelector('#movieForm');
const submitButton = form.querySelector('button[type="submit"]');
const feedback = document.querySelector('#movieFeedback');
const previewTitle = document.querySelector('#previewTitle');
const previewPoster = document.querySelector('#previewPoster');
const previewHero = document.querySelector('#previewHero');
const movieAdminList = document.querySelector('#movieAdminList');
const employeeName = document.querySelector('#employeeName');
const employeeUnit = document.querySelector('#employeeUnit');

employeeName.textContent = localStorage.getItem('visionFuncionarioNome') || 'Funcionario';
employeeUnit.textContent = `Unidade ${localStorage.getItem('visionFuncionarioUnidade') || 'Cacador'}`;

function valor(id) {
  return document.querySelector(`#${id}`)?.value.trim() || '';
}

function mostrarFeedback(mensagem, sucesso = false) {
  feedback.textContent = mensagem;
  feedback.classList.toggle('success', sucesso);
}

function imagemOuLogo(caminho) {
  return caminho || 'assets/logo.png';
}
function escapeHtml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function atualizarPrevia() {
  previewTitle.textContent = valor('tituloBrasil') || 'Novo filme';
  previewPoster.src = imagemOuLogo(valor('imagemPoster'));
  previewHero.src = imagemOuLogo(valor('imagemDestaque'));
}

function montarPayload() {
  return {
    tituloBrasil: valor('tituloBrasil'),
    tituloOriginal: valor('tituloOriginal'),
    duracaoMinutos: Number(valor('duracaoMinutos')),
    classificacaoIndicativa: valor('classificacaoIndicativa'),
    sinopse: valor('sinopse'),
    imagemPoster: valor('imagemPoster'),
    imagemDestaque: valor('imagemDestaque'),
    generoDescricao: valor('generoDescricao'),
    distribuidora: valor('distribuidora'),
    direcao: valor('direcao'),
    roteiro: valor('roteiro'),
    elenco: valor('elenco')
  };
}

let pedidoDeFilmes = 0;

async function carregarFilmes() {
  const pedido = ++pedidoDeFilmes;
  try {
    const resposta = await fetch(`${API_URL}/filmes`);
    if (!resposta.ok) throw new Error('Nao foi possivel carregar filmes');
    const filmes = await resposta.json();
    if (pedido !== pedidoDeFilmes) return;
    if (!filmes.length) {
      movieAdminList.innerHTML = '<p class="login-feedback">Nenhum filme cadastrado.</p>';
      return;
    }
    const ultimos = filmes.slice(-5).reverse();

    movieAdminList.innerHTML = ultimos.map((filme) => {
      const titulo = filme.tituloBrasil || filme.tituloOriginal || 'Filme';
      const tituloSeguro = escapeHtml(titulo);
      return `
        <article class="movie-admin-item">
          <img src="${escapeHtml(filme.imagemPoster || 'assets/logo.png')}" alt="">
          <div>
            <h3>${tituloSeguro}</h3>
            <p>${escapeHtml(filme.generoDescricao || 'Genero nao informado')} - ${filme.duracaoMinutos || 0} min</p>
            <p>${escapeHtml(filme.direcao || 'Direcao nao informada')}</p>
            <div class="movie-admin-actions">
              <button class="mini-link danger-link" type="button" data-delete-movie="${filme.idFilme}" data-movie-title="${tituloSeguro}">
                Excluir
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  } catch (erro) {
    if (pedido !== pedidoDeFilmes) return;
    movieAdminList.innerHTML = '<p class="login-feedback">Nao foi possivel carregar a lista de filmes.</p>';
  }
}


movieAdminList.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-delete-movie]');
  if (!button) return;

  const titulo = button.dataset.movieTitle || 'este filme';
  const confirmar = window.confirm(`Excluir ${titulo}? As sessoes e ingressos vinculados tambem serao removidos.`);
  if (!confirmar) return;

  button.disabled = true;
  mostrarFeedback('Excluindo filme...');

  try {
    const resposta = await fetch(`${API_URL}/filmes/${button.dataset.deleteMovie}`, { method: 'DELETE' });
    if (!resposta.ok) {
      const texto = await resposta.text();
      throw new Error(texto || 'Nao foi possivel excluir o filme.');
    }

    mostrarFeedback(`Filme excluido: ${titulo}.`, true);
    await carregarFilmes();
  } catch (erro) {
    mostrarFeedback(erro.message || 'Erro ao excluir filme.');
    button.disabled = false;
  }
});
form.addEventListener('input', atualizarPrevia);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  mostrarFeedback('');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const payload = montarPayload();
  if (!payload.duracaoMinutos || payload.duracaoMinutos <= 0) {
    mostrarFeedback('Informe uma duracao valida.');
    return;
  }

  submitButton.disabled = true;
  try {
    const resposta = await fetch(`${API_URL}/filmes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!resposta.ok) {
      const texto = await resposta.text();
      throw new Error(texto || 'Nao foi possivel salvar o filme.');
    }

    const filme = await resposta.json();
    mostrarFeedback(`Filme cadastrado: ${filme.tituloBrasil}.`, true);
    form.reset();
    atualizarPrevia();
    await carregarFilmes();
  } catch (erro) {
    mostrarFeedback(erro.message || 'Erro ao salvar filme.');
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector('#employeeLogout')?.addEventListener('click', () => {
  localStorage.removeItem('visionFuncionarioLogado');
  localStorage.removeItem('visionFuncionarioNome');
  localStorage.removeItem('visionFuncionarioUnidade');
  window.location.href = 'funcionario-login.html';
});

const logoDaPrevia = new URL('assets/logo.png', document.baseURI).href;
for (const imagem of [previewPoster, previewHero]) {
  imagem.addEventListener('error', () => {
    if (imagem.src !== logoDaPrevia) imagem.src = logoDaPrevia;
  });
}

atualizarPrevia();
carregarFilmes();

if (window.lucide) {
  lucide.createIcons();
}