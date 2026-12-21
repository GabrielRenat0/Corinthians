import { escapeHtml } from '../utils/html.js';

/**
 * @class IdolsGrid
 * @classdesc Renderiza o grid de lendas históricas com animação de entrada.
 */
export class IdolsGrid {
  /**
   * @param {string} gridId - ID do container no HTML
   * @param {import('../../data/clubs/index.js').IdolEntry[]} idols - Ídolos do clube
   */
  constructor(gridId, idols = []) {
    this._grid  = document.getElementById(gridId);
    this._idols = idols;
  }

  /** Renderiza cards e ativa observer de animação */
  init() {
    if (!this._grid) return;
    this._render();
    this._observeCards();
  }

  // ── Privado ───────────────────────────────────────────────────────

  _render() {
    this._idols.forEach((idol, i) => {
      const card = this._buildCard(idol, i);
      this._grid.appendChild(card);
    });
  }

  /**
   * Constrói o elemento DOM de um card de ídolo
   * @param {Object} idol - Dados do ídolo
   * @param {number} i    - Índice (para delay de animação)
   * @returns {HTMLElement}
   */
  _buildCard(idol, i) {
    // Stat secundário: gols quando houver; senão, o dado próprio do ídolo
    // (ex.: goleiros usam secondaryStat: { value, label }); sem dado, não exibe.
    const secondary = idol.goals > 0
      ? { value: idol.goals, label: 'gols' }
      : idol.secondaryStat;
    const secondaryStat = secondary
      ? '<div class="idol-stat"><span class="idol-stat__val">' + escapeHtml(secondary.value) + '</span><span class="idol-stat__lbl">' + escapeHtml(secondary.label) + '</span></div>'
      : '';

    const card = document.createElement('div');
    card.className = 'idol-card';
    card.style.animationDelay = (i * 0.08) + 's';

    const name     = escapeHtml(idol.name);
    const photo    = escapeHtml(idol.photo);
    const initials = escapeHtml(idol.initials);

    const photoHTML = idol.photo
      ? '<img class="idol-card__photo" src="' + photo + '" alt="Foto de ' + name + '" loading="lazy" onerror="this.remove();" />'
      : '';
    const avatarHTML = idol.photo
      ? '<img src="' + photo + '" alt="" loading="lazy" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'inline\';" /><span style="display:none">' + initials + '</span>'
      : '<span>' + initials + '</span>';

    card.innerHTML =
      '<div class="idol-card__bg" style="background:' + escapeHtml(idol.color) + '"></div>' +
      photoHTML +
      '<div class="idol-card__number">' + escapeHtml(idol.number) + '</div>' +
      '<div class="idol-card__avatar">' + avatarHTML + '</div>' +
      '<div class="idol-card__body">' +
        '<span class="idol-card__badge">'  + escapeHtml(idol.badge)    + '</span>' +
        '<h3 class="idol-card__name">'     + name                      + '</h3>'  +
        '<p class="idol-card__pos">'       + escapeHtml(idol.position) + ' · ' + escapeHtml(idol.period) + '</p>' +
        '<div class="idol-card__stats">' +
          '<div class="idol-stat">' +
            '<span class="idol-stat__val">' + escapeHtml(idol.games) + '</span>' +
            '<span class="idol-stat__lbl">jogos</span>' +
          '</div>' +
          secondaryStat +
        '</div>' +
        this._quoteHtml(idol) +
      '</div>';

    return card;
  }

  /**
   * Frase do card: citação real entre aspas (`quote`, com `quoteSource`)
   * ou um destaque descritivo, sem aspas (`highlight`).
   * @param {Object} idol
   * @returns {string}
   */
  _quoteHtml(idol) {
    if (idol.quote) {
      return '<blockquote class="idol-card__quote">"' + escapeHtml(idol.quote) + '"</blockquote>';
    }
    if (idol.highlight) {
      return '<p class="idol-card__quote idol-card__quote--plain">' + escapeHtml(idol.highlight) + '</p>';
    }
    return '';
  }

  /** Anima cada card ao entrar na viewport */
  _observeCards() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    this._grid.querySelectorAll('.idol-card').forEach(el => observer.observe(el));
  }
}
