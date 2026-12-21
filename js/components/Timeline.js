import { escapeHtml } from '../utils/html.js';

/**
 * @class Timeline
 * @classdesc Renderiza e anima a linha do tempo histórica de um clube.
 */
export class Timeline {
  /**
   * @param {string} containerId - ID do container no HTML
   * @param {import('../../data/clubs/index.js').TimelineEntry[]} items - Momentos da linha do tempo
   */
  constructor(containerId, items = []) {
    this._container = document.getElementById(containerId);
    this._items     = items;
  }

  /** Renderiza os itens e ativa o observer de animação */
  init() {
    if (!this._container) return;
    this._render();
    this._observeItems();
  }

  // ── Privado ───────────────────────────────────────────────────────

  /** Cria e insere os elementos da timeline no DOM */
  _render() {
    this._items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'timeline-item';
      el.innerHTML =
        '<div class="item-content">' +
          '<div class="item-year">'  + escapeHtml(item.year)  + '</div>' +
          '<div class="item-title">' + escapeHtml(item.title) + '</div>' +
          '<p class="item-text">'    + escapeHtml(item.text)  + '</p>'  +
        '</div>' +
        '<div class="item-dot"><span></span></div>' +
        '<div class="item-empty"></div>';
      this._container.appendChild(el);
    });
  }

  /** Usa IntersectionObserver para animar itens ao entrar na viewport */
  _observeItems() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    this._container.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));
  }
}
