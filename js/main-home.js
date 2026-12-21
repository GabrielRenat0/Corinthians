/**
 * @fileoverview Ponto de entrada da Home Page.
 */

import { StandingsTable } from './components/StandingsTable.js';
import { LeagueStats } from './components/LeagueStats.js';
import { MatchesWidget } from './components/MatchesWidget.js';
import { leagueData } from '../data/league-data.js';
import { standingsData } from '../data/standings.js';
import { CLUB_SLUGS } from '../data/clubs/index.js';

/** Clube com a linha destacada na tabela (o projeto nasceu como site do Timão). */
const HIGHLIGHT_CLUB = 'corinthians';

/**
 * Preenche o ano da temporada a partir dos dados sincronizados,
 * para a home acompanhar a virada de temporada sem editar o HTML.
 * @param {string} season - ex.: "2026"
 */
function applySeason(season) {
  if (!/^\d{4}$/.test(season || '')) return;
  document.querySelectorAll('[data-season]').forEach(el => { el.textContent = season; });
  document.querySelectorAll('[data-season-short]').forEach(el => { el.textContent = season.slice(2); });
  document.title = document.title.replace(/\d{4}/, season);
}

document.addEventListener('DOMContentLoaded', () => {

  applySeason(standingsData.season);

  // Tabela do Brasileirão — clubes com página viram links
  const table = new StandingsTable('standingsContainer', {
    pageIds: CLUB_SLUGS,
    highlightId: HIGHLIGHT_CLUB,
  });
  table.init();

  // Coluna de Estatísticas (Artilharia, Garçons, Ataque, Defesas)
  const stats = new LeagueStats('statsContainer', leagueData);
  stats.init();

  // Coluna de Partidas (Últimos Jogos e Próximas Rodadas)
  const matches = new MatchesWidget('matchesContainer', leagueData, CLUB_SLUGS);
  matches.init();

});
