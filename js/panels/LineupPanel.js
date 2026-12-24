import { Panel }      from './Panel.js';
import { escapeHtml } from '../utils/html.js';
import { sourceHtml } from '../utils/source.js';

/**
 * @class LineupPanel
 * @extends Panel
 * @classdesc Painel lateral de escalações históricas.
 */
export class LineupPanel extends Panel {
  /**
   * @param {string} overlayId - ID do overlay compartilhado
   * @param {Object<number, import('../../data/clubs/index.js').LineupEntry>} lineups - Escalações por ano
   * @param {number} [featuredYear] - Ano aberto por padrão (padrão: o mais recente)
   */
  constructor(overlayId, lineups = {}, featuredYear) {
    // Chama o construtor da classe pai (Panel)
    super('lineupPanel', 'lineupFab', 'lineupClose', overlayId, 'fabToggle');

    // Estado interno encapsulado
    this._lineups = lineups;
    this._years   = Object.keys(lineups).map(Number).sort((a, b) => a - b);
    this._activeYear = this._years.includes(featuredYear)
      ? featuredYear
      : this._years[this._years.length - 1];

    // Referências aos elementos internos do painel
    this._yearsEl = document.getElementById('lineupYears');
    this._metaEl  = document.getElementById('lineupMeta');
    this._fieldEl = document.getElementById('lineupField');
    this._benchEl = document.getElementById('lineupBench');

    this.render();
  }

  // ── Polimorfismo: sobrescreve Panel.render() ──────────────────────

  /** Renderiza o seletor de anos e a escalação inicial */
  render() {
    if (this._years.length === 0) {
      if (this._metaEl) this._metaEl.innerHTML = '<p class="lp-context">Escalações ainda não disponíveis para este clube.</p>';
      return;
    }
    this._renderYearButtons();
    this._renderLineup(this._activeYear);
  }

  // ── Métodos privados ──────────────────────────────────────────────

  /** Cria os botões de seleção de ano */
  _renderYearButtons() {
    if (!this._yearsEl) return;
    this._yearsEl.innerHTML = '';

    this._years.forEach(year => {
      const btn = document.createElement('button');
      btn.className   = 'lineup-year-btn' + (year === this._activeYear ? ' active' : '');
      btn.textContent = year;
      btn.setAttribute('aria-pressed', year === this._activeYear);
      btn.addEventListener('click', () => this._selectYear(year));
      this._yearsEl.appendChild(btn);
    });
  }

  /**
   * Seleciona um ano e re-renderiza a escalação
   * @param {number} year - Ano a ser exibido
   */
  _selectYear(year) {
    this._activeYear = year;

    // Atualiza estado visual dos botões
    this._yearsEl.querySelectorAll('.lineup-year-btn').forEach(btn => {
      const isActive = parseInt(btn.textContent) === year;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });

    // Scroll suave para o botão ativo
    const activeBtn = this._yearsEl.querySelector('.lineup-year-btn.active');
    activeBtn?.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });

    this._renderLineup(year);
  }

  /**
   * Renderiza meta-informações, campo e banco para um ano
   * @param {number} year
   */
  _renderLineup(year) {
    const data = this._lineups[year];
    if (!data) return;

    this._renderMeta(data);
    this._renderField(data.rows);
    this._renderBench(data);
  }

  /**
   * Renderiza título, técnico e contexto histórico
   * @param {Object} data - Dados da escalação
   */
  _renderMeta(data) {
    if (!this._metaEl) return;
    this._metaEl.innerHTML =
      '<h3 class="lp-title">' + escapeHtml(data.title) + '</h3>' +
      '<p class="lp-coach">' + escapeHtml(data.coach) + ' &nbsp;·&nbsp; <span>' + escapeHtml(data.formation) + '</span></p>' +
      '<p class="lp-context">' + escapeHtml(data.context) + '</p>' +
      sourceHtml(data.source, 'lp-source');
  }

  /**
   * Renderiza o campo visual com jogadores posicionados por linha
   * As linhas chegam como [GK, DEF, MID, ATK] e são invertidas para
   * exibir o ataque no topo do campo (visualmente mais natural).
   * @param {string[][]} rows
   */
  _renderField(rows = []) {
    if (!this._fieldEl) return;
    this._fieldEl.innerHTML = '';

    // Inverte: campo mostra ATK no topo, GK na base
    [...rows].reverse().forEach(row => {
      const rowEl = document.createElement('div');
      rowEl.className = 'lp-row';

      row.forEach(name => {
        const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('');
        const player   = document.createElement('div');
        player.className = 'lp-player';
        player.innerHTML =
          '<div class="lp-player__circle">' + escapeHtml(initials) + '</div>' +
          '<span class="lp-player__name">' + escapeHtml(name) + '</span>';
        rowEl.appendChild(player);
      });

      this._fieldEl.appendChild(rowEl);
    });
  }

  /**
   * Renderiza quem entrou no jogo (`subs`) ou, na falta disso, o banco (`bench`).
   * @param {{subs?: string[], bench?: string[]}} data
   */
  _renderBench(data) {
    if (!this._benchEl) return;
    const list = data.subs || data.bench || [];
    if (list.length === 0) {
      this._benchEl.innerHTML = '';
      return;
    }
    const players = list.map(n => '<span class="lp-bench-player">' + escapeHtml(n) + '</span>').join('');
    this._benchEl.innerHTML =
      '<p class="lp-bench-title">' + (data.subs ? 'Entraram no jogo' : 'Banco de reservas') + '</p>' +
      '<div class="lp-bench-list">' + players + '</div>';
  }
}
