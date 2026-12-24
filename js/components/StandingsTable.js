import { StandingsService } from '../services/StandingsService.js';
import { escapeHtml } from '../utils/html.js';

const ZONE_COLORS = {
  'libertadores-g': '#1a9e3f',
  'libertadores-p': '#5bc27a',
  'sulamericana':   '#e07c00',
  'neutro':         'transparent',
  'rebaixamento':   '#cc2222',
};

/** Resultado na API (W/D/L) → letra exibida e descrição. */
const FORM_LABELS = {
  W: ['V', 'Vitória'],
  D: ['E', 'Empate'],
  L: ['D', 'Derrota'],
};

const ZONE_LABELS = {
  'libertadores-g': 'Libertadores (Grupos)',
  'libertadores-p': 'Libertadores (Preliminar)',
  'sulamericana':   'Sul-Americana',
  'rebaixamento':   'Rebaixamento',
};

/**
 * @class StandingsTable
 * @classdesc Tabela de classificação do Brasileirão. Clubes com página
 * viram links (`clubes/<id>.html`) e um clube pode ter a linha destacada.
 */
export class StandingsTable {
  /**
   * @param {string} containerId
   * @param {Object}   [options]
   * @param {string[]} [options.pageIds=[]]     - IDs dos clubes que têm página
   * @param {string}   [options.highlightId]    - ID do clube com a linha destacada
   */
  constructor(containerId, { pageIds = [], highlightId = null } = {}) {
    this._container   = document.getElementById(containerId);
    this._service     = new StandingsService();
    this._pageIds     = new Set(pageIds);
    this._highlightId = highlightId;
  }

  async init() {
    if (!this._container) return;
    this._showLoading();
    try {
      const data = await this._service.fetch();
      // Garante que os times estejam ordenados pelo critério da CBF
      this._render(data, this._service.sort(data.teams));
    } catch (e) {
      console.error('[StandingsTable] Erro:', e);
      this._container.innerHTML = '<p style="color:#888;padding:2rem">Erro ao carregar tabela.</p>';
    }
  }

  _showLoading() {
    this._container.innerHTML =
      '<div class="standings-loading">' +
        '<div class="standings-loading__spinner"></div>' +
        '<p>Carregando tabela...</p>' +
      '</div>';
  }

  _render(data, teams) {
    let lastZone = '';
    const rows = teams.map((team, i) => {
      const pos        = i + 1;
      const sg         = team.gf - team.ga;
      const sgStr      = sg > 0 ? '+' + sg : String(sg);
      const zoneColor  = ZONE_COLORS[team.zone] || 'transparent';
      const zoneLabel  = ZONE_LABELS[team.zone] || '';
      const separator  = team.zone !== lastZone && i > 0;
      lastZone = team.zone;

      const name = escapeHtml(team.name);

      // Coluna 1 — bolinha de zona
      const zoneDot = team.zone !== 'neutro'
        ? '<span class="zone-dot" style="background:' + zoneColor + '" title="' + zoneLabel + '"></span>'
        : '<span class="zone-dot zone-dot--empty"></span>';

      // Coluna 3 — escudo oficial do time (com fallback para círculo com inicial)
      const crestImg = team.crest
        ? '<img src="' + escapeHtml(team.crest) + '" alt="' + name + '" class="team-crest" loading="lazy" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'inline-flex\';" />'
        : '';
      const fallbackCircle =
        '<span class="team-circle" style="' + (team.crest ? 'display:none;' : '') +
          'background:' + escapeHtml(team.color) + ';color:' + escapeHtml(team.accent) + '">' +
          escapeHtml((team.short || team.name || '?')[0]) +
        '</span>';
      const circle = crestImg + fallbackCircle;

      // Coluna 4 — nome (link se o clube tiver página)
      const nameCell = this._pageIds.has(team.id)
        ? '<a href="clubes/' + escapeHtml(team.id) + '.html" class="team-name-link">' +
            name +
            '<svg class="team-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>' +
          '</a>'
        : '<span class="team-name-text">' + name + '</span>';

      // Forma (do jogo mais antigo para o mais recente)
      const formHTML = (team.form || []).filter(r => FORM_LABELS[r]).map(r => {
        const [letter, label] = FORM_LABELS[r];
        return '<span class="form-badge form-badge--' + r.toLowerCase() + '" title="' + label + '">' + letter + '</span>';
      }).join('');

      const trClass = [
        'standings-row',
        team.id === this._highlightId ? 'standings-row--highlight' : '',
        separator ? 'standings-row--zone-break' : '',
      ].filter(Boolean).join(' ');

      return (
        '<tr class="' + trClass + '">' +
          '<td class="col-zone">'   + zoneDot                    + '</td>' +
          '<td class="col-pos">'    + pos                        + '</td>' +
          '<td class="col-circle">' + circle                     + '</td>' +
          '<td class="col-team">'   + nameCell                   + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.played)    + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.won)       + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.drawn)     + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.lost)      + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.gf)        + '</td>' +
          '<td class="col-num">'    + escapeHtml(team.ga)        + '</td>' +
          '<td class="col-num col-sg">' + sgStr                  + '</td>' +
          '<td class="col-pts">'    + escapeHtml(team.points)    + '</td>' +
          '<td class="col-form">'   + formHTML                   + '</td>' +
        '</tr>'
      );
    }).join('');

    this._container.innerHTML =
      '<div class="standings-meta">' +
        '<span class="standings-round">🗓 ' + (data.round ? escapeHtml(data.round) + 'ª Rodada' : 'Temporada ' + escapeHtml(data.season)) + '</span>' +
        '<span class="standings-updated">Atualizado em ' + escapeHtml(data.updated) + '</span>' +
      '</div>' +
      '<div class="standings-table-wrap">' +
        '<table class="standings-table">' +
          '<thead><tr>' +
            '<th class="col-zone"></th>' +
            '<th class="col-pos">#</th>' +
            '<th class="col-circle"></th>' +
            '<th class="col-team">Clube</th>' +
            '<th class="col-num" title="Jogos">J</th>' +
            '<th class="col-num" title="Vitórias">V</th>' +
            '<th class="col-num" title="Empates">E</th>' +
            '<th class="col-num" title="Derrotas">D</th>' +
            '<th class="col-num" title="Gols Pró">GP</th>' +
            '<th class="col-num" title="Gols Contra">GC</th>' +
            '<th class="col-num col-sg" title="Saldo de Gols">SG</th>' +
            '<th class="col-pts" title="Pontos">PTS</th>' +
            '<th class="col-form" title="Últimos 5 jogos, do mais antigo para o mais recente">Forma</th>' +
          '</tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="standings-legend">' +
        '<span><i class="legend-dot" style="background:#1a9e3f"></i>Libertadores (Grupos)</span>' +
        '<span><i class="legend-dot" style="background:#5bc27a"></i>Libertadores (Preliminar)</span>' +
        '<span><i class="legend-dot" style="background:#e07c00"></i>Sul-Americana</span>' +
        '<span><i class="legend-dot" style="background:#cc2222"></i>Rebaixamento</span>' +
      '</div>';
  }
}
