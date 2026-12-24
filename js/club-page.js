/**
 * @fileoverview Ponto de entrada único das páginas de clube.
 *
 * Cada página HTML é só uma casca com `<div id="clubApp" data-club="<slug>">`.
 * Este módulo carrega os dados do clube (data/clubs/<slug>.js), monta a página
 * e entrega os dados para cada componente.
 */

import { Navbar }      from './components/Navbar.js';
import { Timeline }    from './components/Timeline.js';
import { TitlesGrid }  from './components/TitlesGrid.js';
import { Carousel }    from './components/Carousel.js';
import { IdolsGrid }   from './components/IdolsGrid.js';
import { StatCounter } from './components/StatCounter.js';
import { FabMenu }     from './components/FabMenu.js';
import { LineupPanel } from './panels/LineupPanel.js';
import { StatsPanel }  from './panels/StatsPanel.js';
import { escapeHtml }  from './utils/html.js';
import { renderImageCredits } from './utils/credits.js';

import { loadClub }    from '../data/clubs/index.js';

const NAV_LINKS = [
  ['#hero',     'Início'],
  ['#timeline', 'História'],
  ['#idols',    'Ídolos'],
  ['#titles',   'Conquistas'],
  ['#moments',  'Momentos'],
];

/** Nome da aba para as categorias que não definem `tab`. */
const STAT_TAB_LABELS = {
  scorers: 'Artilheiros',
  assists: 'Assistências',
  games:   'Jogos',
  saves:   'Pênaltis',
};

/**
 * Gera uma aba para cada categoria de estatística do clube, na ordem dos dados.
 * @param {Object<string, import('../data/clubs/index.js').StatCategory>} [stats]
 * @returns {string}
 */
function renderStatTabs(stats = {}) {
  return Object.entries(stats).map(([key, category], index) => {
    const label = category.tab || STAT_TAB_LABELS[key] || category.title;
    return `<button class="stats-tab${index === 0 ? ' active' : ''}" data-tab="${escapeHtml(key)}">${escapeHtml(category.icon || '')} ${escapeHtml(label)}</button>`;
  }).join('');
}

/**
 * Gera o HTML da página. Os campos `subtitle` e `quote` aceitam HTML
 * (ex.: <br>, <em>); todos os outros são escapados.
 * @param {import('../data/clubs/index.js').ClubData} data
 * @returns {string}
 */
function renderClubShell(data) {
  const name      = escapeHtml(data.name);
  const shortName = escapeHtml(data.shortName);
  const heroLines = data.heroLines || [data.shortName, 'História'];
  const navLinks  = cls => NAV_LINKS
    .map(([href, label]) => `<a href="${href}" class="${cls}">${label}</a>`)
    .join('\n          ');

  return `
    <nav class="navbar" id="navbar">
      <div class="navbar__inner">
        <span class="navbar__brand">${shortName}</span>
        <div class="navbar__links">
          ${navLinks('navbar__link')}
        </div>
        <button class="navbar__burger" id="navBurger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="navbar__mobile" id="navMobile">
          ${navLinks('navbar__mobile-link')}
      </div>
    </nav>

    <header class="hero" id="hero">
      <div class="hero__grain"></div>
      <div class="hero__stripes"></div>
      <div class="hero__content">
        <p class="hero__eyebrow">${escapeHtml(data.founded)}</p>
        <h1 class="hero__title">
          ${heroLines.map((line, index) => `<span class="${index === 1 ? 'accent' : ''}">${escapeHtml(line)}</span>`).join('')}
        </h1>
        <p class="hero__sub">${data.subtitle}</p>
        <button class="hero__cta" id="heroCta">Explorar história</button>
      </div>
      <div class="hero__badge">
        <img class="hero__crest" src="${escapeHtml(data.crest)}" alt="Escudo do ${name}" />
      </div>
      <div class="scroll-hint"><span>↓</span></div>
    </header>

    <section class="stats-bar">
      ${data.heroStats.map((stat, index) => `
        <div class="stat" data-target="${escapeHtml(stat.target)}">
          <span class="stat__num" id="s${index + 1}">0</span>
          <span class="stat__label">${escapeHtml(stat.label)}</span>
        </div>
      `).join('')}
    </section>

    <main class="timeline-section" id="timeline">
      <div class="section-header">
        <h2>A <em>linha do tempo</em></h2>
        <p>${escapeHtml(data.timelineIntro)}</p>
      </div>
      <div class="timeline" id="timelineContainer"></div>
    </main>

    <section class="idols-section" id="idols">
      <div class="section-header">
        <h2>Lendas <em>imortais</em></h2>
        <p>${escapeHtml(data.idolsIntro)}</p>
      </div>
      <div class="idols-grid" id="idolsGrid"></div>
    </section>

    <section class="titles-section" id="titles">
      <div class="section-header">
        <h2>Principais <em>conquistas</em></h2>
      </div>
      <div class="titles-grid" id="titlesGrid"></div>
    </section>

    <section class="carousel-section" id="moments">
      <div class="section-header">
        <h2>Grandes <em>momentos</em></h2>
        <p>${escapeHtml(data.momentsIntro)}</p>
      </div>
      <div class="carousel" id="carousel" tabindex="0">
        <div class="carousel__track" id="carouselTrack"></div>
        <button class="carousel__btn carousel__btn--prev" id="carouselPrev" aria-label="Anterior">&#8592;</button>
        <button class="carousel__btn carousel__btn--next" id="carouselNext" aria-label="Próximo">&#8594;</button>
        <div class="carousel__dots" id="carouselDots"></div>
      </div>
    </section>

    <section class="quote-section">
      <blockquote>${data.quote}</blockquote>
    </section>

    <footer class="footer">
      <p>© 2026 — Página histórica não-oficial sobre o ${name}</p>${renderImageCredits(data)}
    </footer>

    <div class="fab-menu" id="fabMenu">
      <div class="fab-menu__options" id="fabOptions">
        <button class="fab-option" id="lineupFab" aria-label="Ver escalações históricas">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/>
          </svg>
          <span>Escalações</span>
        </button>
        <button class="fab-option" id="statsFab" aria-label="Ver estatísticas históricas">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          <span>Estatísticas</span>
        </button>
      </div>
      <button class="fab-toggle" id="fabToggle" aria-label="Abrir menu">
        <svg class="fab-toggle__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/>
        </svg>
        <span>Menu</span>
      </button>
    </div>

    <!-- Overlay compartilhado pelos dois painéis -->
    <div class="lineup-overlay" id="lineupOverlay"></div>

    <aside class="lineup-panel" id="lineupPanel" aria-hidden="true">
      <div class="lineup-panel__header">
        <div>
          <p class="lineup-panel__eyebrow">${name}</p>
          <h2 class="lineup-panel__title">Escalações <em>Históricas</em></h2>
        </div>
        <button class="lineup-panel__close" id="lineupClose" aria-label="Fechar">✕</button>
      </div>
      <div class="lineup-years" id="lineupYears"></div>
      <div class="lineup-content" id="lineupContent">
        <div class="lineup-meta" id="lineupMeta"></div>
        <div class="lineup-field" id="lineupField"></div>
        <div class="lineup-bench" id="lineupBench"></div>
      </div>
    </aside>

    <aside class="stats-panel" id="statsPanel" aria-hidden="true">
      <div class="lineup-panel__header">
        <div>
          <p class="lineup-panel__eyebrow">${name}</p>
          <h2 class="lineup-panel__title">Estatísticas <em>Históricas</em></h2>
        </div>
        <button class="lineup-panel__close" id="statsClose" aria-label="Fechar">✕</button>
      </div>
      <div class="stats-panel__tabs" id="statsTabs">
        ${renderStatTabs(data.stats)}
      </div>
      <div class="stats-panel__content" id="statsPanelContent"></div>
    </aside>
  `;
}

/**
 * Monta a página e inicializa os componentes com os dados do clube.
 * @param {HTMLElement} app
 * @param {import('../data/clubs/index.js').ClubData} data
 */
function initClubPage(app, data) {
  document.title = `${data.name} — História`;
  document.body.className = [data.autoTheme ? 'auto-theme' : '', data.theme]
    .filter(Boolean).join(' ');
  app.innerHTML = renderClubShell(data);

  new Navbar().init();
  new Timeline('timelineContainer', data.timeline).init();
  new TitlesGrid('titlesGrid', data.titles).init();
  new Carousel('carouselTrack', 'carouselDots', 'carouselPrev', 'carouselNext', 'carousel', data.carousel).init();
  new IdolsGrid('idolsGrid', data.idols).init();

  new StatCounter('.stats-bar', data.heroStats.map((stat, index) => ({
    id: `s${index + 1}`,
    target: stat.target,
  }))).init();

  // O overlay é compartilhado entre os dois painéis
  const lineupPanel = new LineupPanel('lineupOverlay', data.lineups, data.featuredLineup);
  const statsPanel  = new StatsPanel('lineupOverlay', data.stats);
  new FabMenu('fabMenu', 'fabToggle', 'fabOptions').init();

  document.getElementById('heroCta')?.addEventListener('click', () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (lineupPanel.isOpen) lineupPanel.close();
    else if (statsPanel.isOpen) statsPanel.close();
  });
}

function showError(app, message) {
  app.innerHTML = `<p class="club-error">${escapeHtml(message)} <a href="../index.html">Voltar para a tabela</a></p>`;
}

async function boot() {
  const app = document.getElementById('clubApp');
  if (!app) return;

  try {
    const data = await loadClub(app.dataset.club);
    if (!data) {
      showError(app, 'Clube não encontrado.');
      return;
    }
    initClubPage(app, data);
  } catch (error) {
    console.error('[club-page] Erro ao carregar o clube:', error);
    showError(app, 'Não foi possível carregar a página do clube.');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
