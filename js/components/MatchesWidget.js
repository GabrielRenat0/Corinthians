import { escapeHtml } from '../utils/html.js';

/**
 * @class MatchesWidget
 * @classdesc Central de Jogos do Brasileirão: exibe últimos resultados com placares e datas,
 * e próximos confrontos com horários. Jogos de clubes com página ficam destacados.
 */
/** Situações sem placar que merecem um rótulo próprio no lugar do horário. */
const STATUS_LABELS = {
  IN_PLAY:   'Ao vivo',
  PAUSED:    'Intervalo',
  POSTPONED: 'Adiado',
  SUSPENDED: 'Suspenso',
  CANCELLED: 'Cancelado',
};

export class MatchesWidget {
  /**
   * @param {string}   containerId - ID do container no HTML
   * @param {Object}   data        - Conteúdo de data/league-data.js
   * @param {string[]} featuredIds - IDs dos clubes destacados (os que têm página)
   */
  constructor(containerId, data = {}, featuredIds = []) {
    this._container = document.getElementById(containerId);
    this._data      = data;
    this._featured  = new Set(featuredIds);
    this._activeTab = 'recent'; // 'recent' | 'next'
  }

  init() {
    if (!this._container) return;
    this._render();
    this._bindEvents();
  }

  // ── Privado ───────────────────────────────────────────────────────

  _bindEvents() {
    const tabRecent = this._container.querySelector('#tabRecentMatches');
    const tabNext = this._container.querySelector('#tabNextMatches');

    if (tabRecent && tabNext) {
      tabRecent.addEventListener('click', () => {
        this._activeTab = 'recent';
        this._render();
        this._bindEvents();
      });

      tabNext.addEventListener('click', () => {
        this._activeTab = 'next';
        this._render();
        this._bindEvents();
      });
    }
  }

  _render() {
    const data = this._data;
    const isRecent = this._activeTab === 'recent';
    const matches = isRecent ? (data.recentMatches || []) : (data.nextMatches || []);
    const seasonOver = !data.nextRound;
    const emptyMessage = !isRecent && seasonOver
      ? 'Temporada encerrada — não há próximos jogos.'
      : 'Nenhuma partida encontrada.';

    const matchesHTML = matches.map(m => {
      const homeFeatured = this._featured.has(m.homeTeam.id);
      const awayFeatured = this._featured.has(m.awayTeam.id);

      const hasScore = m.score.home !== null && m.score.away !== null;
      const scoreBadge = hasScore
        ? `<span class="match-score">${escapeHtml(m.score.home)} <span>×</span> ${escapeHtml(m.score.away)}</span>`
        : `<span class="match-vs">vs</span>`;

      return `
        <div class="match-card ${homeFeatured || awayFeatured ? 'match-card--highlight' : ''}">
          <div class="match-card__header">
            <span class="match-date">📅 ${m.weekday ? `${escapeHtml(m.weekday)}, ` : ''}${escapeHtml(m.date)}</span>
            <span class="match-time">${this._statusLabel(m, hasScore)}</span>
          </div>

          <div class="match-card__teams">
            ${this._team(m.homeTeam, 'home', homeFeatured)}

            <div class="match-center">
              ${scoreBadge}
            </div>

            ${this._team(m.awayTeam, 'away', awayFeatured)}
          </div>
        </div>
      `;
    }).join('');

    this._container.innerHTML = `
      <div class="sidebar-card">
        <div class="sidebar-card__header">
          <div class="sidebar-card__icon">🗓️</div>
          <div>
            <h3>Central de Jogos</h3>
            <p>Placares e próximas partidas da Série A</p>
          </div>
        </div>

        <div class="matches-nav-tabs">
          <button id="tabRecentMatches" class="matches-tab-btn ${isRecent ? 'is-active' : ''}">
            ${data.round ? `Últimos (${escapeHtml(data.round)}ª Rodada)` : 'Últimos'}
          </button>
          <button id="tabNextMatches" class="matches-tab-btn ${!isRecent ? 'is-active' : ''}">
            ${data.nextRound ? `Próximos (${escapeHtml(data.nextRound)}ª Rodada)` : 'Próximos'}
          </button>
        </div>

        <div class="matches-list">
          ${matchesHTML.length > 0 ? matchesHTML : `<p class="matches-empty">${emptyMessage}</p>`}
        </div>
      </div>
    `;
  }

  /**
   * Texto do canto do card: situação especial, "Encerrado" ou o horário.
   * @param {Object} match
   * @param {boolean} hasScore
   * @returns {string}
   */
  _statusLabel(match, hasScore) {
    if (STATUS_LABELS[match.status]) return STATUS_LABELS[match.status];
    if (hasScore) return 'Encerrado';
    return `⏰ ${escapeHtml(match.time)}`;
  }

  /**
   * Monta o bloco de um time (escudo + nome).
   * @param {{name: string, crest?: string}} team
   * @param {'home'|'away'} side
   * @param {boolean} featured - Se o clube tem página (nome em destaque)
   * @returns {string}
   */
  _team(team, side, featured) {
    const name = escapeHtml(team.name);
    return `
            <div class="match-team match-team--${side} ${featured ? 'match-team--featured' : ''}">
              ${team.crest ? `<img src="${escapeHtml(team.crest)}" alt="${name}" class="match-team__crest" />` : ''}
              <span class="match-team__name" title="${name}">${name}</span>
            </div>`;
  }
}
