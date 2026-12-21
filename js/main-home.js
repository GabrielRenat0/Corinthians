/**
 * @fileoverview Ponto de entrada da Home Page.
 */

import { StandingsTable } from './components/StandingsTable.js';
import { LeagueStats } from './components/LeagueStats.js';
import { MatchesWidget } from './components/MatchesWidget.js';
import { leagueData } from '../data/league-data.js';
import { CLUB_SLUGS } from '../data/clubs/index.js';

/** Clube com a linha destacada na tabela (o projeto nasceu como site do Timão). */
const HIGHLIGHT_CLUB = 'corinthians';

document.addEventListener('DOMContentLoaded', () => {

  // Tabela do Brasileirão 2026 — clubes com página viram links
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
