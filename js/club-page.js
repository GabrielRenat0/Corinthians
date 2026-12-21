import { Navbar }      from './components/Navbar.js';
import { Timeline }    from './components/Timeline.js';
import { TitlesGrid }  from './components/TitlesGrid.js';
import { Carousel }    from './components/Carousel.js';
import { IdolsGrid }   from './components/IdolsGrid.js';
import { StatCounter } from './components/StatCounter.js';
import { FabMenu }     from './components/FabMenu.js';
import { LineupPanel } from './panels/LineupPanel.js';
import { StatsPanel }  from './panels/StatsPanel.js';

import { clubPages }   from '../data/club-pages.js';
import { timelineData } from '../data/timeline.js';
import { titlesData }  from '../data/titles.js';
import { carouselData } from '../data/carousel.js';
import { idolsData }   from '../data/idols.js';
import { lineupData }  from '../data/lineups.js';
import { statsData }   from '../data/stats.js';

const slug = window.clubSlug;
const club = clubPages[slug];

function replaceArray(target, values) {
  target.splice(0, target.length, ...values);
}

function replaceObject(target, values) {
  Object.keys(target).forEach(key => delete target[key]);
  Object.assign(target, values);
}

function renderClubShell(data) {
  const heroLines = data.heroLines || [data.shortName, 'História'];

  document.title = `${data.name} — História`;
  document.body.className = `club-page ${data.theme}`;

  document.getElementById('clubApp').innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="navbar__inner">
        <span class="navbar__brand">${data.shortName}</span>
        <div class="navbar__links">
          <a href="#hero" class="navbar__link">Início</a>
          <a href="#timeline" class="navbar__link">História</a>
          <a href="#idols" class="navbar__link">Ídolos</a>
          <a href="#titles" class="navbar__link">Conquistas</a>
          <a href="#moments" class="navbar__link">Momentos</a>
        </div>
        <button class="navbar__burger" id="navBurger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="navbar__mobile" id="navMobile">
        <a href="#hero" class="navbar__mobile-link">Início</a>
        <a href="#timeline" class="navbar__mobile-link">História</a>
        <a href="#idols" class="navbar__mobile-link">Ídolos</a>
        <a href="#titles" class="navbar__mobile-link">Conquistas</a>
        <a href="#moments" class="navbar__mobile-link">Momentos</a>
      </div>
    </nav>

    <header class="hero" id="hero">
      <div class="hero__grain"></div>
      <div class="hero__stripes"></div>
      <div class="hero__content">
        <p class="hero__eyebrow">${data.founded}</p>
        <h1 class="hero__title">
          ${heroLines.map((line, index) => `<span class="${index === 1 ? 'accent' : ''}">${line}</span>`).join('')}
        </h1>
        <p class="hero__sub">${data.subtitle}</p>
        <button class="hero__cta" id="heroCta">Explorar história</button>
      </div>
      <div class="hero__badge">
        <img class="hero__crest" src="${data.crest}" alt="Escudo do ${data.shortName}" />
      </div>
      <div class="scroll-hint"><span>↓</span></div>
    </header>

    <section class="stats-bar">
      ${data.heroStats.map((stat, index) => `
        <div class="stat" data-target="${stat.target}">
          <span class="stat__num" id="s${index + 1}">0</span>
          <span class="stat__label">${stat.label}</span>
        </div>
      `).join('')}
    </section>

    <main class="timeline-section" id="timeline">
      <div class="section-header">
        <h2>A <em>linha do tempo</em></h2>
        <p>${data.timelineIntro}</p>
      </div>
      <div class="timeline" id="timelineContainer"></div>
    </main>

    <section class="idols-section" id="idols">
      <div class="section-header">
        <h2>Lendas <em>imortais</em></h2>
        <p>${data.idolsIntro}</p>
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
        <p>${data.momentsIntro}</p>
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
      <p>© 2026 — Página histórica não-oficial sobre o ${data.name}</p>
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

    <div class="lineup-overlay" id="lineupOverlay"></div>

    <aside class="lineup-panel" id="lineupPanel" aria-hidden="true">
      <div class="lineup-panel__header">
        <div>
          <p class="lineup-panel__eyebrow">${data.name}</p>
          <h2 class="lineup-panel__title">Escalações <em>Históricas</em></h2>
        </div>
        <button class="lineup-panel__close" id="lineupClose" aria-label="Fechar">×</button>
      </div>
      <div class="lineup-years" id="lineupYears"></div>
      <div class="lineup-content">
        <div class="lineup-meta" id="lineupMeta"></div>
        <div class="lineup-field" id="lineupField"></div>
        <div class="lineup-bench" id="lineupBench"></div>
      </div>
    </aside>

    <aside class="stats-panel" id="statsPanel" aria-hidden="true">
      <div class="lineup-panel__header">
        <div>
          <p class="lineup-panel__eyebrow">${data.name}</p>
          <h2 class="lineup-panel__title">Estatísticas <em>Históricas</em></h2>
        </div>
        <button class="lineup-panel__close" id="statsClose" aria-label="Fechar">×</button>
      </div>
      <div class="stats-panel__tabs" id="statsTabs">
        <button class="stats-tab active" data-tab="scorers">⚽ Artilheiros</button>
        <button class="stats-tab" data-tab="assists">🎯 Assistências</button>
        <button class="stats-tab" data-tab="games">👕 Jogos</button>
        <button class="stats-tab" data-tab="saves">🧤 Pênaltis</button>
      </div>
      <div class="stats-panel__content" id="statsPanelContent"></div>
    </aside>
  `;
}

function applyClubData(data) {
  replaceArray(timelineData, data.timeline);
  replaceArray(titlesData, data.titles);
  replaceArray(carouselData, data.carousel);
  replaceArray(idolsData, data.idols);
  replaceObject(lineupData, data.lineups);
  replaceObject(statsData, data.stats);
}

function initClubPage(data) {
  applyClubData(data);
  renderClubShell(data);

  new Navbar().init();
  new Timeline('timelineContainer').init();
  new TitlesGrid('titlesGrid').init();
  new Carousel('carouselTrack', 'carouselDots', 'carouselPrev', 'carouselNext', 'carousel').init();
  new IdolsGrid('idolsGrid').init();

  new StatCounter('.stats-bar', data.heroStats.map((stat, index) => ({
    id: `s${index + 1}`,
    target: stat.target,
  }))).init();

  const lineupPanel = new LineupPanel('lineupOverlay');
  const statsPanel = new StatsPanel('lineupOverlay');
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

function boot() {
  if (!club) {
    document.getElementById('clubApp').textContent = 'Clube não encontrado.';
    return;
  }

  initClubPage(club);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
