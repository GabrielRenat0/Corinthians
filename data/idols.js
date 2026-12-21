/**
 * @fileoverview Dados das lendas históricas do Corinthians.
 *
 * @typedef {Object} IdolEntry
 * @property {string} name     - Nome do jogador
 * @property {string} position - Posição em campo
 * @property {string} period   - Período no clube
 * @property {string} number   - Número da camisa
 * @property {number} games    - Total de jogos
 * @property {number} goals    - Total de gols
 * @property {string} quote    - Frase marcante
 * @property {string} color    - Cor de fundo do card (hex)
 * @property {string} initials - Iniciais para o avatar
 * @property {string} badge    - Apelido/título
 * @property {string} photo    - Foto da lenda
 * @property {{value: number, label: string}} [secondaryStat] - Número exibido quando goals = 0 (ex.: goleiros)
 */

export const idolsData = [
  {
    name: "Sócrates",
    position: "Meia",
    period: "1978 – 1984",
    number: "8",
    games: 297,
    goals: 172,
    quote: "Vencer não é o mais importante. O mais importante é ser digno da vitória.",
    color: "#1a3a1a",
    initials: "DR",
    badge: "Democracia Corinthiana",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Socrates%20(futebolista)%20participando%20do%20movimento%20pol%C3%ADtico%20Diretas%20J%C3%A1.jpg"
  },
  {
    name: "Marcelinho Carioca",
    position: "Meia-atacante",
    period: "1994 – 2001 · 2006",
    number: "10",
    games: 433,
    goals: 206,
    quote: "O Corinthians é minha vida. Aqui eu nasci para o futebol.",
    color: "#1a1a2e",
    initials: "MC",
    badge: "Ídolo da Fiel",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Marcelinho%20Carioca.JPG"
  },
  {
    name: "Ronaldo Fenômeno",
    position: "Centroavante",
    period: "2009 – 2011",
    number: "9",
    games: 69,
    goals: 35,
    quote: "Escolhi o Corinthians porque queria ganhar. E ganhamos.",
    color: "#1f1a00",
    initials: "R9",
    badge: "O Fenômeno",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Ronaldo2009Corinthians.jpg"
  },
  {
    name: "Cássio",
    position: "Goleiro",
    period: "2012 – 2023",
    number: "12",
    games: 712,
    goals: 0,
    secondaryStat: { value: 32, label: "pênaltis def." },
    quote: "Esse clube me deu tudo. Dei minha vida por essa camisa.",
    color: "#1a0a0a",
    initials: "CA",
    badge: "Maior Goleiro da História",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Cassio-Corinthians-jul-2022.jpg"
  },
  {
    name: "Paolo Guerrero",
    position: "Centroavante",
    period: "2012 – 2015",
    number: "9",
    games: 174,
    goals: 100,
    quote: "No Corinthians aprendi o que é ser campeão de verdade.",
    color: "#1a0d00",
    initials: "PG",
    badge: "Herói da Libertadores",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Paolo%20Guerrero%20with%20Corinthians%20celebrate%20FIFA%20Club%20World%20Cup%20win%20%28cropped%29.jpg"
  },
  {
    name: "Rivellino",
    position: "Meia",
    period: "1965 – 1974",
    number: "10",
    games: 473,
    goals: 133,
    quote: "O Corinthians é o maior clube do mundo. E eu tive a honra de jogar aqui.",
    color: "#0a1a2a",
    initials: "RI",
    badge: "Gênio do Futebol",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Rivellino%201970.jpg"
  },
  {
    name: "Wladimir",
    position: "Lateral-esquerdo",
    period: "1972 – 1985 · 1987",
    number: "6",
    games: 806,
    goals: 23,
    quote: "Democracia Corinthiana foi a experiência mais bonita que vivi no esporte.",
    color: "#001a1a",
    initials: "WL",
    badge: "Recordista de Jogos",
    photo: "https://static.gazetaesportiva.com/uploads/imagem/2021/06/01/Wladimir.jpeg"
  },
  {
    name: "Jadson",
    position: "Meia",
    period: "2014 – 2022",
    number: "10",
    games: 358,
    goals: 72,
    quote: "A Fiel me deu amor que não recebi em nenhum outro lugar.",
    color: "#1a1500",
    initials: "JD",
    badge: "Maestro do Timão",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/JadsonRodriguesCorinthians.png"
  }
];
