const SHOWCASE_STORAGE_KEY = 'visionVitrinePersonalizada';

if (localStorage.getItem('visionFuncionarioLogado') !== 'true') {
  window.location.replace('funcionario-login.html');
}

const showcaseForm = document.querySelector('#showcaseForm');
const feedback = document.querySelector('#showcaseFeedback');
const saveButton = document.querySelector('#saveShowcase');
const resetButton = document.querySelector('#resetShowcase');
const employeeName = document.querySelector('#employeeName');
const employeeUnit = document.querySelector('#employeeUnit');

employeeName.textContent = localStorage.getItem('visionFuncionarioNome') || 'Funcionario';
employeeUnit.textContent = `Unidade ${localStorage.getItem('visionFuncionarioUnidade') || 'Cacador'}`;

const imageOptions = [
  { label: 'Planeta dos Macacos', value: 'assets/img/showcase/planeta-dos-macacos.png' },
  { label: 'Carros', value: 'assets/img/showcase/mcqueen.png' },
  { label: 'Jurassic Park', value: 'assets/img/showcase/espinossauro.png' },
  { label: 'Bad Boys', value: 'assets/img/showcase/badboys.png' }
];

const defaultSlides = [
  {
    kicker: 'Em cartaz',
    titulo: 'Planeta dos Macacos\nO Reinado',
    descricao: 'Muitos anos apos o reinado de Cesar, um jovem macaco inicia uma jornada que muda o futuro de sua especie.',
    imagem: 'assets/img/showcase/planeta-dos-macacos.png',
    posicao: 'center top',
    tamanho: 'cover'
  },
  {
    kicker: 'Animacao',
    titulo: 'Carros',
    descricao: 'Relampago McQueen descobre que vencer nem sempre e o mais importante da corrida.',
    imagem: 'assets/img/showcase/mcqueen.png',
    posicao: '76% 58%',
    tamanho: 'auto 128%'
  },
  {
    kicker: 'Aventura',
    titulo: 'Jurassic Park III',
    descricao: 'Uma nova viagem leva sobreviventes para uma ilha onde os dinossauros ainda dominam.',
    imagem: 'assets/img/showcase/espinossauro.png',
    posicao: '72% center',
    tamanho: 'auto 118%'
  },
  {
    kicker: 'Acao',
    titulo: 'Bad Boys',
    descricao: 'Os parceiros mais explosivos voltam para mais uma missao cheia de perseguicoes.',
    imagem: 'assets/img/showcase/badboys.png',
    posicao: 'center top',
    tamanho: 'cover'
  }
];

function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function showFeedback(message, success = false) {
  feedback.textContent = message;
  feedback.classList.toggle('success', success);
}

function loadSlides() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHOWCASE_STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) {
      return defaultSlides.map((slide, index) => {
        const stored = saved[index];
        if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return { ...slide };
        return {
          ...slide,
          ...stored,
          titulo: typeof stored.titulo === 'string' ? stored.titulo : slide.titulo
        };
      });
    }
  } catch (error) {
    // Dados inválidos não impedem que o editor abra com a vitrine padrão.
  }
  return defaultSlides.map((slide) => ({ ...slide }));
}

function renderForm(slides) {
  showcaseForm.innerHTML = slides.map((slide, index) => `
    <article class="staff-card showcase-editor-card" data-slide-card="${index}">
      <div class="staff-card-title">
        <span><i data-lucide="image"></i></span>
        <div>
          <p class="kicker">Slide ${index + 1}</p>
          <h2>${escapeHtml(slide.titulo.split('\n')[0] || `Destaque ${index + 1}`)}</h2>
        </div>
      </div>

      <div class="showcase-preview" style="--preview-image: url('${escapeHtml(slide.imagem)}'); --preview-position: ${escapeHtml(slide.posicao)}; --preview-size: ${escapeHtml(slide.tamanho)}">
        <img src="${escapeHtml(slide.imagem)}" alt="">
        <div>
          <span>${escapeHtml(slide.kicker)}</span>
          <strong>${escapeHtml(slide.titulo).replace(/\n/g, ' ')}</strong>
        </div>
      </div>

      <label for="kicker-${index}">Chamada pequena</label>
      <div class="input-control">
        <i data-lucide="badge"></i>
        <input id="kicker-${index}" name="kicker" type="text" value="${escapeHtml(slide.kicker)}" required>
      </div>

      <label for="titulo-${index}">Titulo</label>
      <textarea id="titulo-${index}" name="titulo" required>${escapeHtml(slide.titulo)}</textarea>

      <label for="descricao-${index}">Texto</label>
      <textarea id="descricao-${index}" name="descricao" required>${escapeHtml(slide.descricao)}</textarea>

      <label for="imagem-${index}">Imagem da vitrine</label>
      <div class="input-control">
        <i data-lucide="panorama"></i>
        <select id="imagem-${index}" name="imagem">
          ${imageOptions.map((option) => `<option value="${option.value}" ${option.value === slide.imagem ? 'selected' : ''}>${option.label}</option>`).join('')}
        </select>
      </div>

      <div class="form-grid-2">
        <div>
          <label for="posicao-${index}">Posicao</label>
          <div class="input-control">
            <i data-lucide="move"></i>
            <input id="posicao-${index}" name="posicao" type="text" value="${escapeHtml(slide.posicao)}" placeholder="center top">
          </div>
        </div>
        <div>
          <label for="tamanho-${index}">Tamanho</label>
          <div class="input-control">
            <i data-lucide="maximize"></i>
            <input id="tamanho-${index}" name="tamanho" type="text" value="${escapeHtml(slide.tamanho)}" placeholder="cover">
          </div>
        </div>
      </div>
    </article>
  `).join('');

  if (window.lucide) {
    lucide.createIcons();
  }
}

function collectSlides() {
  return Array.from(showcaseForm.querySelectorAll('[data-slide-card]')).map((card) => ({
    kicker: card.querySelector('[name="kicker"]').value.trim() || 'Em cartaz',
    titulo: card.querySelector('[name="titulo"]').value.trim() || 'Filme em destaque',
    descricao: card.querySelector('[name="descricao"]').value.trim() || 'Texto da vitrine.',
    imagem: card.querySelector('[name="imagem"]').value,
    posicao: card.querySelector('[name="posicao"]').value.trim() || 'center top',
    tamanho: card.querySelector('[name="tamanho"]').value.trim() || 'cover'
  }));
}

function refreshPreviews() {
  collectSlides().forEach((slide, index) => {
    const card = showcaseForm.querySelector(`[data-slide-card="${index}"]`);
    const preview = card?.querySelector('.showcase-preview');
    if (!preview) return;
    preview.style.setProperty('--preview-image', `url('${slide.imagem}')`);
    preview.style.setProperty('--preview-position', slide.posicao);
    preview.style.setProperty('--preview-size', slide.tamanho);
    preview.querySelector('img').src = slide.imagem;
    preview.querySelector('span').textContent = slide.kicker;
    preview.querySelector('strong').textContent = slide.titulo.replace(/\n/g, ' ');
  });
}

showcaseForm.addEventListener('input', refreshPreviews);
showcaseForm.addEventListener('change', refreshPreviews);

saveButton.addEventListener('click', () => {
  if (!showcaseForm.checkValidity()) {
    showcaseForm.reportValidity();
    return;
  }

  try {
    localStorage.setItem(SHOWCASE_STORAGE_KEY, JSON.stringify(collectSlides()));
    showFeedback('Vitrine salva. Recarregue a home para ver a alteracao.', true);
  } catch (erro) {
    showFeedback('Não foi possível salvar a vitrine neste navegador.');
  }
});

resetButton.addEventListener('click', () => {
  try {
    localStorage.removeItem(SHOWCASE_STORAGE_KEY);
  } catch (erro) {
    showFeedback('Não foi possível restaurar a vitrine neste navegador.');
    return;
  }
  renderForm(defaultSlides.map((slide) => ({ ...slide })));
  showFeedback('Vitrine restaurada para o padrao.', true);
});

document.querySelector('#employeeLogout')?.addEventListener('click', () => {
  localStorage.removeItem('visionFuncionarioLogado');
  localStorage.removeItem('visionFuncionarioNome');
  localStorage.removeItem('visionFuncionarioUnidade');
  localStorage.removeItem('visionFuncionarioCargo');
  window.location.href = 'funcionario-login.html';
});

renderForm(loadSlides());
