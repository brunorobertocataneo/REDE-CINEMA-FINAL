const API_URL = 'http://localhost:8080';

const ticketsGrid = document.querySelector('#ticketsGrid');
const ticketsUser = document.querySelector('#ticketsUser');

function obterUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem('usuarioLogado'));
  } catch (erro) {
    return null;
  }
}

function formatarDataHora(valor) {
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return '-';

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(data);
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor || 0);
}

function escaparTexto(valor) {
  const entidades = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(valor).replace(/[&<>"']/g, (caractere) => entidades[caractere]);
}

function renderVazio(mensagem) {
  ticketsGrid.innerHTML = `<article class="ticket-summary empty-ticket"><h3></h3><a class="ticket-button" href="index.html#filmes">Ver filmes</a></article>`;
  ticketsGrid.querySelector('h3').textContent = mensagem;
}

function renderIngressos(ingressos) {
  const registros = Array.isArray(ingressos)
    ? ingressos.filter(item => item && typeof item === 'object' && item.idIngresso != null)
    : [];
  if (!registros.length) {
    renderVazio('Voce ainda nao comprou ingressos.');
    return;
  }

  ticketsGrid.innerHTML = registros.map((ingresso) => {
    const sessao = ingresso.sessao || {};
    const filme = sessao.filme || {};
    const sala = sessao.sala || {};
    const unidade = sala.unidade || {};
    const assento = ingresso.assento || {};

    return `
      <article class="ticket-summary">
        <div class="ticket-summary-top">
          <span class="rating small">${escaparTexto(ingresso.statusIngresso || 'Vendido')}</span>
          <strong>#${escaparTexto(ingresso.idIngresso)}</strong>
        </div>
        <h3>${escaparTexto(filme.tituloBrasil || filme.tituloOriginal || 'Filme')}</h3>
        <p>${escaparTexto(unidade.nomeFantasia || 'Grupo Cine')} - ${escaparTexto(unidade.cidade || 'Cacador')}</p>
        <div class="ticket-summary-grid">
          <span><small>Sessao</small><strong>${sessao.inicio ? formatarDataHora(sessao.inicio) : '-'}</strong></span>
          <span><small>Sala</small><strong>${escaparTexto(sala.numeroSala || '-')}</strong></span>
          <span><small>Assento</small><strong>${escaparTexto(assento.fila || '')}${escaparTexto(assento.numero || '')}</strong></span>
          <span><small>Valor</small><strong>${formatarMoeda(ingresso.valorPago)}</strong></span>
        </div>
      </article>
    `;
  }).join('');
}

async function carregarIngressos() {
  const usuario = obterUsuarioLogado();
  if (!usuario || !usuario.idUsuario) {
    window.location.href = `login.html?redirect=${encodeURIComponent('meus-ingressos.html')}`;
    return;
  }

  ticketsUser.textContent = `Ingressos de ${usuario.nome}`;

  try {
    const resposta = await fetch(`${API_URL}/ingressos?usuarioId=${usuario.idUsuario}`);
    if (!resposta.ok) throw new Error('Nao foi possivel carregar seus ingressos.');
    const ingressos = await resposta.json();
    renderIngressos(ingressos);
  } catch (erro) {
    renderVazio(erro.message);
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

carregarIngressos();