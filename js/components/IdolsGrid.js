import { idolsData } from '../../data/idols.js';

/**
 * @class IdolsGrid
 * @classdesc Renderiza o grid de lendas históricas com animação de entrada.
 */
export class IdolsGrid {
  /**
   * @param {string} gridId - ID do container no HTML
   */
  constructor(gridId) {
    this._grid = document.getElementById(gridId);
  }

  /** Renderiza cards e ativa observer de animação */
  init() {
    this._render();
    this._observeCards();
  }

  // ── Privado ───────────────────────────────────────────────────────

  _render() {
    if (!this._grid) return;

    idolsData.forEach((idol, i) => {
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
      ? '<div class="idol-stat"><span class="idol-stat__val">' + secondary.value + '</span><span class="idol-stat__lbl">' + secondary.label + '</span></div>'
      : '';

    const card = document.createElement('div');
    card.className = 'idol-card';
    card.style.animationDelay = (i * 0.08) + 's';

    const photoHTML = idol.photo
      ? '<img class="idol-card__photo" src="' + idol.photo + '" alt="Foto de ' + idol.name + '" loading="lazy" onerror="this.remove();" />'
      : '';
    const avatarHTML = idol.photo
      ? '<img src="' + idol.photo + '" alt="" loading="lazy" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'inline\';" /><span style="display:none">' + idol.initials + '</span>'
      : '<span>' + idol.initials + '</span>';

    card.innerHTML =
      '<div class="idol-card__bg" style="background:' + idol.color + '"></div>' +
      photoHTML +
      '<div class="idol-card__number">' + idol.number + '</div>' +
      '<div class="idol-card__avatar">' + avatarHTML + '</div>' +
      '<div class="idol-card__body">' +
        '<span class="idol-card__badge">'  + idol.badge    + '</span>' +
        '<h3 class="idol-card__name">'     + idol.name     + '</h3>'  +
        '<p class="idol-card__pos">'       + idol.position + ' · ' + idol.period + '</p>' +
        '<div class="idol-card__stats">' +
          '<div class="idol-stat">' +
            '<span class="idol-stat__val">' + idol.games + '</span>' +
            '<span class="idol-stat__lbl">jogos</span>' +
          '</div>' +
          secondaryStat +
        '</div>' +
        '<blockquote class="idol-card__quote">"' + idol.quote + '"</blockquote>' +
      '</div>';

    return card;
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
