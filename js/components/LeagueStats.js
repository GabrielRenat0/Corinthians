import { escapeHtml } from '../utils/html.js';

/**
 * @class LeagueStats
 * @classdesc Renderiza o painel de estatísticas do Brasileirão (artilharia, assistências, ataques e defesas).
 */
export class LeagueStats {
  /**
   * @param {string} containerId - ID do container no HTML
   * @param {Object} data - Conteúdo de data/league-data.js
   */
  constructor(containerId, data = {}) {
    this._container = document.getElementById(containerId);
    this._data      = data;
  }

  init() {
    if (!this._container) return;
    this._render(this._data);
  }

  // ── Privado ───────────────────────────────────────────────────────

  _render(data) {
    const scorers  = data.scorers || [];
    const assists  = data.assists || [];
    const defenses = data.bestDefenses || [];
    const attacks  = data.bestAttacks || [];

    const topScorer = scorers[0] || {};

    const scorersHTML = scorers.slice(0, 5).map((s, idx) => this._row({
      rank: idx + 1, crest: s.crest, crestAlt: s.team, name: s.player,
      detail: `${s.team} · ${s.playedMatches}j`, value: s.goals, unit: 'gols',
    })).join('');

    const assistsHTML = assists.slice(0, 5).map((s, idx) => this._row({
      rank: idx + 1, crest: s.crest, crestAlt: s.team, name: s.player,
      detail: s.team, value: s.assists, unit: 'ast',
    })).join('');

    const attackHTML = attacks.slice(0, 4).map((a, idx) => this._row({
      rank: idx + 1, crest: a.crest, crestAlt: a.name, name: a.name,
      detail: `${a.played} jogos · média ${a.average}`, value: a.gf, unit: 'gols',
    })).join('');

    const defenseHTML = defenses.slice(0, 4).map((d, idx) => this._row({
      rank: idx + 1, crest: d.crest, crestAlt: d.name, name: d.name,
      detail: `${d.played} jogos · média ${d.average}`, value: d.ga, unit: 'gols',
    })).join('');

    this._container.innerHTML = `
      <div class="sidebar-card">
        <div class="sidebar-card__header">
          <div class="sidebar-card__icon">⚽</div>
          <div>
            <h3>Artilharia</h3>
            <p>Principais goleadores do campeonato</p>
          </div>
        </div>

        <div class="stat-highlight-card">
          <div class="stat-highlight-crest">
            ${topScorer.crest ? `<img src="${escapeHtml(topScorer.crest)}" alt="${escapeHtml(topScorer.team)}" />` : ''}
          </div>
          <div class="stat-highlight-info">
            <span class="stat-highlight-label">LÍDER DE GOLS</span>
            <strong class="stat-highlight-name">${escapeHtml(topScorer.player || '—')}</strong>
            <span class="stat-highlight-team">${escapeHtml(topScorer.team || '—')}</span>
          </div>
          <div class="stat-highlight-num">
            <span>${escapeHtml(topScorer.goals || 0)}</span>
            <small>gols</small>
          </div>
        </div>

        <div class="stat-list">
          ${scorersHTML}
        </div>
      </div>

      <div class="sidebar-card">
        <div class="sidebar-card__header">
          <div class="sidebar-card__icon">🎯</div>
          <div>
            <h3>Garçons</h3>
            <p>Líderes em assistências</p>
          </div>
        </div>

        <div class="stat-list">
          ${assistsHTML}
        </div>
      </div>

      <div class="sidebar-card">
        <div class="sidebar-card__header">
          <div class="sidebar-card__icon">🔥</div>
          <div>
            <h3>Ataque</h3>
            <p>Mais gols marcados na Série A</p>
          </div>
        </div>

        <div class="stat-list">
          ${attackHTML}
        </div>
      </div>

      <div class="sidebar-card">
        <div class="sidebar-card__header">
          <div class="sidebar-card__icon">🛡️</div>
          <div>
            <h3>Paredão</h3>
            <p>Menos gols sofridos na Série A</p>
          </div>
        </div>

        <div class="stat-list">
          ${defenseHTML}
        </div>
      </div>
    `;
  }

  /**
   * Monta uma linha de ranking (jogador ou clube).
   * @param {{rank: number, crest?: string, crestAlt: string, name: string, detail: string, value: number, unit: string}} row
   * @returns {string}
   */
  _row({ rank, crest, crestAlt, name, detail, value, unit }) {
    return `
      <div class="stat-player-row">
        <span class="stat-player-rank">${rank}</span>
        ${crest ? `<img src="${escapeHtml(crest)}" alt="${escapeHtml(crestAlt)}" class="stat-team-crest" />` : ''}
        <div class="stat-player-info">
          <span class="stat-player-name">${escapeHtml(name)}</span>
          <span class="stat-player-team">${escapeHtml(detail)}</span>
        </div>
        <span class="stat-player-metric"><strong>${escapeHtml(value)}</strong> <em>${unit}</em></span>
      </div>
    `;
  }
}
