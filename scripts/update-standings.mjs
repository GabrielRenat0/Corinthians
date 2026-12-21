/**
 * Atualiza data/standings.js e data/league-data.js com a API football-data.org.
 * Execute com: npm run update-standings
 *
 * A chave da API vem da variável de ambiente FOOTBALL_DATA_API_KEY.
 * Localmente, coloque-a no arquivo .env (veja .env.example);
 * no GitHub Actions, ela vem do secret de mesmo nome.
 *
 * Opcional: FOOTBALL_DATA_SEASON=2026 força uma temporada específica.
 * Sem ela, a API devolve a temporada atual e o ano exibido no site
 * acompanha a virada de temporada sozinho.
 *
 * Os arquivos só são regravados quando os dados mudam, para que a
 * execução diária não gere commits vazios.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLUB_META } from '../data/clubs-meta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const standingsPath  = path.resolve(__dirname, '../data/standings.js');
const leagueDataPath = path.resolve(__dirname, '../data/league-data.js');

const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
if (!API_KEY) {
  console.error('❌ Defina a variável FOOTBALL_DATA_API_KEY (crie um arquivo .env a partir de .env.example).');
  process.exit(1);
}

const SEASON      = process.env.FOOTBALL_DATA_SEASON || '';
const BASE_URL    = 'https://api.football-data.org/v4';
const COMPETITION = 'BSA';
const TIME_ZONE   = 'America/Sao_Paulo';
const FORM_SIZE   = 5;   // jogos considerados na coluna "Forma"
const TOP_PLAYERS = 10;  // jogadores guardados em cada ranking

// ── Utilitários ─────────────────────────────────────────────────────

function getZone(pos) {
  if (pos <= 4)  return 'libertadores-g';
  if (pos <= 6)  return 'libertadores-p';
  if (pos <= 12) return 'sulamericana';
  if (pos >= 17) return 'rebaixamento';
  return 'neutro';
}

function withSeason(endpoint) {
  if (!SEASON) return endpoint;
  return endpoint + (endpoint.includes('?') ? '&' : '?') + `season=${SEASON}`;
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function apiFetch(endpoint, attempt = 1) {
  const res = await fetch(`${BASE_URL}${withSeason(endpoint)}`, {
    headers: { 'X-Auth-Token': API_KEY }
  });
  // Plano gratuito: 10 pedidos por minuto. Se estourar, espera o tempo indicado e tenta de novo.
  if (res.status === 429 && attempt < 3) {
    const wait = Math.min(Number(res.headers.get('X-RequestCounter-Reset')) || 60, 90);
    console.log(`⏳ Limite de pedidos da API atingido. Tentando de novo em ${wait}s...`);
    await sleep(wait * 1000);
    return apiFetch(endpoint, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${endpoint}`);
  return res.json();
}

/** Formata datas sempre no horário de Brasília, seja qual for o fuso da máquina. */
function formatDate(date, options) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: TIME_ZONE, ...options }).format(date);
}

function formatUpdated(date) {
  const day  = formatDate(date, { day: '2-digit', month: '2-digit', year: 'numeric' });
  const time = formatDate(date, { hour: '2-digit', minute: '2-digit' });
  return `${day} às ${time}`;
}

/** Times que a API devolve mas que faltam em data/clubs-meta.js (ex.: recém-promovidos). */
const missingMeta = new Set();

function metaFor(team) {
  const sName = team.shortName || team.name;
  const meta = CLUB_META[sName] || CLUB_META[team.name];
  if (!meta) missingMeta.add(sName);
  return { sName, meta: meta || {} };
}

function normalizeTeamRef(team) {
  const { sName, meta } = metaFor(team);
  return {
    id: meta.id || null,
    name: meta.name || sName,
    short: meta.short || team.tla || sName.slice(0, 3).toUpperCase(),
    crest: team.crest || null
  };
}

function normalizeMatch(m) {
  const date = new Date(m.utcDate);
  return {
    id: m.id,
    status: m.status, // FINISHED, TIMED, SCHEDULED, IN_PLAY, PAUSED, POSTPONED, SUSPENDED, CANCELLED
    matchday: m.matchday,
    date: formatDate(date, { day: '2-digit', month: '2-digit' }),
    time: formatDate(date, { hour: '2-digit', minute: '2-digit' }),
    weekday: formatDate(date, { weekday: 'short' }).replace('.', ''),
    homeTeam: normalizeTeamRef(m.homeTeam),
    awayTeam: normalizeTeamRef(m.awayTeam),
    score: {
      home: m.score?.fullTime?.home ?? null,
      away: m.score?.fullTime?.away ?? null
    }
  };
}

const byDate = (a, b) => new Date(a.utcDate) - new Date(b.utcDate);

/**
 * Rodada "disputada": a maior rodada com pelo menos metade dos jogos encerrados.
 * Assim um jogo antecipado não avança a rodada, e um jogo adiado não a segura.
 * @returns {number|null} null antes do primeiro jogo da temporada
 */
function findPlayedRound(matches) {
  const rounds = new Map();
  for (const m of matches) {
    const r = rounds.get(m.matchday) || { total: 0, finished: 0 };
    r.total += 1;
    if (m.status === 'FINISHED') r.finished += 1;
    rounds.set(m.matchday, r);
  }
  let played = null;
  for (const [matchday, r] of rounds) {
    if (r.finished * 2 >= r.total && (played === null || matchday > played)) played = matchday;
  }
  return played;
}

/**
 * Últimos resultados de cada time (W/D/L), do mais antigo para o mais recente.
 * @returns {Map<number, string[]>} chave: id do time na API
 */
function buildForm(matches) {
  const form = new Map();
  const push = (teamId, result) => {
    if (!form.has(teamId)) form.set(teamId, []);
    form.get(teamId).push(result);
  };
  matches
    .filter(m => m.status === 'FINISHED' && m.score?.winner)
    .sort(byDate)
    .forEach(m => {
      const winner = m.score.winner; // HOME_TEAM | AWAY_TEAM | DRAW
      push(m.homeTeam.id, winner === 'DRAW' ? 'D' : winner === 'HOME_TEAM' ? 'W' : 'L');
      push(m.awayTeam.id, winner === 'DRAW' ? 'D' : winner === 'AWAY_TEAM' ? 'W' : 'L');
    });
  for (const [id, results] of form) form.set(id, results.slice(-FORM_SIZE));
  return form;
}

/** Lê os dados atuais de um arquivo gerado por este script (ou null se não existir). */
function readCurrent(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
  } catch {
    return null;
  }
}

/** Compara os dados ignorando os campos de data da atualização. */
function sameData(a, b) {
  const strip = obj => obj && JSON.stringify({ ...obj, updated: null, updatedAt: null });
  return strip(a) === strip(b);
}

// ── Sincronização ───────────────────────────────────────────────────

async function syncAll() {
  console.log(`🔄 Sincronizando o Brasileirão Série A ${SEASON || '(temporada atual)'}...`);

  // 1. Tabela de classificação
  console.log('📊 1/3 Buscando tabela de classificação...');
  const standingsJson = await apiFetch(`/competitions/${COMPETITION}/standings`);
  // A API nem sempre devolve os empatados na mesma ordem: reordena pelo critério
  // da CBF (pontos → vitórias → saldo → gols pró). Em empate total, vale a ordem da API.
  const table = [...(standingsJson.standings?.[0]?.table || [])].sort((a, b) =>
    b.points - a.points ||
    b.won - a.won ||
    b.goalDifference - a.goalDifference ||
    b.goalsFor - a.goalsFor
  );
  const season = SEASON || String(standingsJson.season?.startDate || '').slice(0, 4);

  if (table.length === 0) {
    // Entre temporadas a API pode devolver a tabela vazia: mantém o que já está no site.
    console.log('⏸️  A API ainda não tem tabela para esta temporada. Dados atuais mantidos.');
    return;
  }

  // 2. Artilharia (50 primeiros, para montar também o ranking de assistências)
  console.log('⚽ 2/3 Buscando artilheiros e assistências...');
  const scorersJson = await apiFetch(`/competitions/${COMPETITION}/scorers?limit=50`);

  // 3. Todos os jogos da temporada (rodadas, forma e jogos adiados)
  console.log('📅 3/3 Buscando os jogos da temporada...');
  const matchesJson = await apiFetch(`/competitions/${COMPETITION}/matches`);
  const matches = matchesJson.matches || [];

  const lastMatchday = matches.reduce((max, m) => Math.max(max, m.matchday || 0), 0);
  const playedRound  = findPlayedRound(matches);
  const nextRound    = playedRound === null
    ? (matches.length ? Math.min(...matches.map(m => m.matchday)) : null)
    : (playedRound < lastMatchday ? playedRound + 1 : null);
  const form = buildForm(matches);

  const teams = table.map((item, idx) => {
    const { sName, meta } = metaFor(item.team);
    return {
      id: meta.id || sName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
      name: meta.name || sName,
      short: meta.short || item.team.tla || sName.slice(0, 3).toUpperCase(),
      crest: item.team.crest || null,
      color: meta.color || '#333333',
      accent: meta.accent || '#FFFFFF',
      played: item.playedGames,
      won: item.won,
      drawn: item.draw,
      lost: item.lost,
      gf: item.goalsFor,
      ga: item.goalsAgainst,
      points: item.points,
      zone: getZone(idx + 1),
      form: form.get(item.team.id) || []
    };
  });

  const players = (scorersJson.scorers || []).map(s => {
    const team = normalizeTeamRef(s.team);
    return {
      player: s.player.name,
      team: team.name,
      teamId: team.id,
      crest: team.crest,
      goals: s.goals,
      assists: s.assists || 0,
      playedMatches: s.playedMatches,
      penalties: s.penalties || 0
    };
  });

  const teamRanking = (key, direction) => [...teams]
    .sort((a, b) => direction * (a[key] - b[key]))
    .slice(0, 5)
    .map(t => ({
      name: t.name,
      id: t.id,
      crest: t.crest,
      [key]: t[key],
      played: t.played,
      average: (t[key] / (t.played || 1)).toFixed(2)
    }));

  const now = new Date();
  const updated = formatUpdated(now);

  const standingsData = {
    season,
    league: 'Brasileirão Betano – Série A',
    round: playedRound,
    updated,
    updatedAt: now.toISOString(),
    source: 'football-data.org',
    teams
  };

  const leagueData = {
    round: playedRound,
    nextRound,
    updated,
    updatedAt: now.toISOString(),
    scorers: players.slice(0, TOP_PLAYERS),
    assists: players
      .filter(p => p.assists > 0)
      .sort((a, b) => b.assists - a.assists || b.goals - a.goals)
      .slice(0, TOP_PLAYERS),
    bestDefenses: teamRanking('ga', 1),
    bestAttacks: teamRanking('gf', -1),
    recentMatches: matches.filter(m => m.matchday === playedRound).sort(byDate).map(normalizeMatch),
    nextMatches: matches.filter(m => m.matchday === nextRound).sort(byDate).map(normalizeMatch)
  };

  if (missingMeta.size) {
    console.warn(`⚠️  Sem cores/nome em data/clubs-meta.js: ${[...missingMeta].join(', ')}`);
  }

  if (sameData(standingsData, readCurrent(standingsPath)) && sameData(leagueData, readCurrent(leagueDataPath))) {
    console.log('✅ Nada mudou desde a última atualização. Arquivos mantidos.');
    return;
  }

  // Grava os dois arquivos só no final: se alguma chamada falhar,
  // nenhum arquivo fica pela metade (tabela nova com jogos antigos).
  fs.writeFileSync(standingsPath, `export const standingsData = ${JSON.stringify(standingsData, null, 2)};\n`, 'utf-8');
  console.log('✅ data/standings.js salvo.');
  fs.writeFileSync(leagueDataPath, `export const leagueData = ${JSON.stringify(leagueData, null, 2)};\n`, 'utf-8');
  console.log('✅ data/league-data.js salvo.');
  console.log(nextRound
    ? `🎉 Temporada ${season}: rodada ${playedRound ?? '—'} disputada, próxima é a ${nextRound}ª.`
    : `🎉 Temporada ${season}: rodada final (${playedRound}) disputada — temporada encerrada.`);
}

syncAll().catch(err => {
  console.error('❌ Erro na sincronização:', err);
  process.exit(1);
});
