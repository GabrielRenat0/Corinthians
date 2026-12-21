import { escapeHtml } from '../utils/html.js';

/**
 * @class TitlesGrid
 * @classdesc Renderiza o grid de conquistas do clube com animação de entrada.
 */
export class TitlesGrid {
  /**
   * @param {string} gridId - ID do elemento grid no HTML
   * @param {import('../../data/clubs/index.js').TitleEntry[]} titles - Conquistas do clube
   */
  constructor(gridId, titles = []) {
    this._grid   = document.getElementById(gridId);
    this._titles = titles;
  }

  /** Renderiza os cards e ativa o observer */
  init() {
    if (!this._grid) return;
    this._render();
    this._observeCards();
  }

  // ── Privado ───────────────────────────────────────────────────────

  _render() {
    this._titles.forEach(t => {
      const card = document.createElement('div');
      card.className = 'title-card';
      card.innerHTML =
        '<div class="title-card__count">' + escapeHtml(t.count) + '</div>' +
        '<div class="title-card__name">'  + escapeHtml(t.name)  + '</div>' +
        '<div class="title-card__years">' + escapeHtml(t.years) + '</div>';
      this._grid.appendChild(card);
    });
  }

  _observeCards() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    this._grid.querySelectorAll('.title-card').forEach(el => observer.observe(el));
  }
}
