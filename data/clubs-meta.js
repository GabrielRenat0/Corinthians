/**
 * @fileoverview Metadados visuais dos clubes da Série A, indexados pelo nome
 * curto que a API football-data.org usa (team.shortName).
 *
 * Usado por scripts/update-standings.mjs para gerar data/standings.js e
 * data/league-data.js. O "id" precisa ser igual ao slug em data/clubs/index.js
 * para que a tabela da home crie o link da página do clube.
 *
 * Na virada de temporada, inclua aqui os clubes que subiram para a Série A.
 */

export const CLUB_META = {
  'Flamengo':      { id: 'flamengo',      name: 'Flamengo',            short: 'FLA', color: '#CC0000', accent: '#111111' },
  'Palmeiras':     { id: 'palmeiras',     name: 'Palmeiras',           short: 'PAL', color: '#006437', accent: '#FFDF00' },
  'Paranaense':    { id: 'athletico',     name: 'Athletico-PR',        short: 'CAP', color: '#CC0000', accent: '#111111' },
  'Fluminense':    { id: 'fluminense',    name: 'Fluminense',          short: 'FLU', color: '#8B0000', accent: '#6DBE45' },
  'Bahia':         { id: 'bahia',         name: 'Bahia',               short: 'BAH', color: '#003DA5', accent: '#E4032E' },
  'Cruzeiro':      { id: 'cruzeiro',      name: 'Cruzeiro',            short: 'CRU', color: '#003DA5', accent: '#FFFF00' },
  'Coritiba':      { id: 'coritiba',      name: 'Coritiba',            short: 'CBB', color: '#006400', accent: '#FFFFFF' },
  'Mineiro':       { id: 'atletico-mg',   name: 'Atlético-MG',         short: 'ATL', color: '#111111', accent: '#FFFFFF' },
  'Bragantino':    { id: 'red-bull',      name: 'Red Bull Bragantino', short: 'RBB', color: '#CC0000', accent: '#FFFF00' },
  'São Paulo':     { id: 'sao-paulo',     name: 'São Paulo',           short: 'SAO', color: '#CC0000', accent: '#FFFFFF' },
  'Vitória':       { id: 'vitoria',       name: 'Vitória',             short: 'VIT', color: '#CC0000', accent: '#111111' },
  'Corinthians':   { id: 'corinthians',   name: 'Corinthians',         short: 'COR', color: '#111111', accent: '#FFFFFF' },
  'Santos':        { id: 'santos',        name: 'Santos',              short: 'SAN', color: '#111111', accent: '#FFFFFF' },
  'Botafogo':      { id: 'botafogo',      name: 'Botafogo',            short: 'BOT', color: '#1a1a1a', accent: '#FFFFFF' },
  'Grêmio':        { id: 'gremio',        name: 'Grêmio',              short: 'GRE', color: '#1B3F7C', accent: '#AECEF0' },
  'Mirassol':      { id: 'mirassol',      name: 'Mirassol',            short: 'MIR', color: '#DAA520', accent: '#111111' },
  'Vasco da Gama': { id: 'vasco',         name: 'Vasco',               short: 'VAS', color: '#111111', accent: '#FFFFFF' },
  'Internacional': { id: 'internacional', name: 'Internacional',       short: 'INT', color: '#CC0000', accent: '#FFFF00' },
  'Clube do Remo': { id: 'remo',          name: 'Remo',                short: 'REM', color: '#003DA5', accent: '#FFFFFF' },
  'Chapecoense':   { id: 'chapecoense',   name: 'Chapecoense',         short: 'CHA', color: '#006633', accent: '#FFFFFF' }
};
