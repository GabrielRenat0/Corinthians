import { Panel }     from './Panel.js';
import { escapeHtml } from '../utils/html.js';
import { sourceHtml } from '../utils/source.js';

/**
 * @class StatsPanel
 * @extends Panel
 * @classdesc Painel lateral de estatísticas históricas com abas.
 */
export class StatsPanel extends Panel {
  /**
   * @param {string} overlayId - ID do overlay compartilhado
   * @param {Object<string, import('../../data/clubs/index.js').StatCategory>} stats - Rankings por aba
   */
  constructor(overlayId, stats = {}) {
    super('statsPanel', 'statsFab', 'statsClose', overlayId, 'fabToggle');

    // Estado interno encapsulado
    this._stats     = stats;
    this._activeTab = Object.keys(stats)[0] || 'scorers';

    // Elementos internos do painel
    this._tabs    = document.querySelectorAll('.stats-tab');
    this._content = document.getElementById('statsPanelContent');

    this.render();
    this._bindTabEvents();
  }

  // ── Polimorfismo: sobrescreve Panel.render() ──────────────────────

  /** Renderiza a aba atualmente ativa */
  render() {
    this._renderTab(this._activeTab);
  }

  // ── Métodos privados ──────────────────────────────────────────────

  /** Registra eventos de clique nas abas */
  _bindTabEvents() {
    this._tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        this._tabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-pressed', t === tab);
        });
        this._activeTab = tab.dataset.tab;
        this._renderTab(this._activeTab);
      });
    });
  }

  /**
   * Renderiza o conteúdo de uma categoria de estatística
   * @param {string} tabKey - Chave da categoria (ex.: scorers, games)
   */
  _renderTab(tabKey) {
    if (!this._content) return;

    const data = this._stats[tabKey];

    if (!data || !data.items || data.items.length === 0) {
      this._content.innerHTML = '<p class="sp-empty">Estatística ainda não disponível para este clube.</p>';
      return;
    }

    // Ordena pelo valor para que medalha e barra reflitam o ranking real,
    // independentemente da ordem em que os dados foram escritos.
    const items = [...data.items].sort((a, b) => b.value - a.value);
    const max   = items[0].value || 1;

    const itemsHTML = items.map((item, i) => {
      const pct   = Math.round((item.value / max) * 100);
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1) + 'º';

      return (
        '<div class="sp-item">' +
          '<div class="sp-item__top">' +
            '<span class="sp-rank">' + medal + '</span>' +
            '<span class="sp-name">' + escapeHtml(item.name) + '</span>' +
            '<span class="sp-value">' + escapeHtml(item.value) + ' <small>' + escapeHtml(data.unit) + '</small></span>' +
          '</div>' +
          '<div class="sp-item__detail">' + escapeHtml(item.detail) + '</div>' +
          '<div class="sp-bar-wrap"><div class="sp-bar" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    this._content.innerHTML =
      '<div class="sp-header">' +
        '<span class="sp-icon">' + escapeHtml(data.icon) + '</span>' +
        '<div>' +
          '<h3 class="sp-title">' + escapeHtml(data.title) + '</h3>' +
          '<p class="sp-sub">' + escapeHtml(data.subtitle) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="sp-list">' + itemsHTML + '</div>' +
      sourceHtml(data.source, 'sp-source');
  }
}
