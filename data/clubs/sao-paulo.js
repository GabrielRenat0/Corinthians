/**
 * @fileoverview Conteúdo da página histórica do São Paulo Futebol Clube.
 * O formato de cada campo está documentado em data/clubs/index.js (ClubData).
 * Campos que aceitam HTML: subtitle e quote. Todos os outros são texto puro.
 */

/** @type {import('./index.js').ClubData} */
export default {
  name: "São Paulo Futebol Clube",
  shortName: "SPFC",
  founded: "Desde 1930",
  crest: "https://crests.football-data.org/1776.png",
  theme: "club--sao-paulo",
  autoTheme: true,
  heroLines: ["São Paulo", "Futebol Clube"],
  subtitle: "A história do Tricolor Paulista,<br>um dos clubes mais vitoriosos do futebol brasileiro.",
  heroStats: [
    { target: 6, label: "Brasileiros" },
    { target: 3, label: "Libertadores" },
    { target: 3, label: "Mundiais" },
    { target: 22000000, label: "Torcedores no Brasil" }
  ],
  timelineIntro: "Mais de nove décadas de conquistas, craques e noites inesquecíveis no Morumbi.",
  idolsIntro: "Os nomes que fizeram o Tricolor ser reconhecido em todos os continentes.",
  momentsIntro: "Decisões, heróis e capítulos eternos da história tricolor.",
  quote: "“Ser são-paulino é carregar três cores<br>e uma história que nunca termina.”",
  timeline: [
    {
      year: "1930",
      title: "Fundação",
      text: "O São Paulo Futebol Clube nasce em 25 de janeiro, reunindo a tradição do futebol paulista e a ambição de construir um clube grande."
    },
    {
      year: "1935",
      title: "Reconstrução",
      text: "Depois de um período de dificuldades, o clube é reorganizado e retoma sua trajetória com a identidade tricolor fortalecida."
    },
    {
      year: "1992",
      title: "Primeira Libertadores",
      text: "Com Telê Santana, Raí e uma geração brilhante, o São Paulo conquista sua primeira Libertadores e inicia uma era internacional."
    },
    {
      year: "1992",
      title: "Mundial de Tóquio",
      text: "O Tricolor vence o Barcelona de Cruyff no Japão e conquista o primeiro Mundial de Clubes de sua história."
    },
    {
      year: "2005",
      title: "Tríplice coroa internacional",
      text: "A equipe de Paulo Autuori vence Paulista, Libertadores e Mundial no mesmo ano, com Rogério Ceni como capitão."
    },
    {
      year: "2023",
      title: "Copa do Brasil",
      text: "O São Paulo conquista pela primeira vez a Copa do Brasil, completando sua coleção de grandes troféus nacionais."
    }
  ],
  titles: [
    { count: 6, name: "Campeonato Brasileiro", years: "1977 · 1986 · 1991 · 2006 · 2007 · 2008" },
    { count: 22, name: "Campeonato Paulista", years: "1931 · 1943 · 1975 · 1989 · 2000 · 2021" },
    { count: 3, name: "Copa Libertadores", years: "1992 · 1993 · 2005" },
    { count: 3, name: "Mundial de Clubes", years: "1992 · 1993 · 2005" },
    { count: 1, name: "Copa do Brasil", years: "2023" },
    { count: 2, name: "Recopa Sul-Americana", years: "1993 · 1994" }
  ],
  idols: [
    {
      name: "Rogério Ceni",
      position: "Goleiro",
      period: "1993 – 2015",
      number: "01",
      games: 1237,
      goals: 131,
      quote: "O São Paulo é a minha vida.",
      color: "#5a0b16",
      initials: "RC",
      badge: "M1TO",
      photo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Rog%C3%A9rio_Ceni_2008.jpg"
    },
    {
      name: "Raí",
      position: "Meia",
      period: "1987 – 1993 · 1998",
      number: "10",
      games: 395,
      goals: 128,
      quote: "Aqui aprendi que a camisa pesa e inspira.",
      color: "#24101a",
      initials: "RA",
      badge: "Maestro Tricolor",
      photo: "https://static.gazetaesportiva.com/uploads/imagem/2020/06/05/Ra%C3%AD.png"
    },
    {
      name: "Kaká",
      position: "Meia-atacante",
      period: "2001 – 2003 · 2014",
      number: "08",
      games: 155,
      goals: 51,
      quote: "Foi no São Paulo que tudo começou.",
      color: "#26131a",
      initials: "KK",
      badge: "Bola de Ouro",
      photo: "https://www.saopaulo92.com.br/Anexos/e9c713b8-ef54-4a07-b4e2-3f6c21acb003/pages.core.institucional/c0396909-5e05-4bdf-86e1-9459ab3b3d68/DsSistema/DRQjMn1W4AEMoku.jpg"
    },
    {
      name: "Luís Fabiano",
      position: "Centroavante",
      period: "2001 – 2004 · 2011 – 2015",
      number: "09",
      games: 347,
      goals: 212,
      quote: "O Morumbi sempre foi minha casa.",
      color: "#3a1019",
      initials: "LF",
      badge: "Fabuloso",
      photo: "https://cdn-img.zerozero.pt/img/planteis/new/17/06/2431706_luis_fabiano_20251009064747.png"
    },
    {
      name: "Careca",
      position: "Centroavante",
      period: "1983 – 1987",
      number: "09",
      games: 194,
      goals: 115,
      quote: "Vestir o Tricolor foi uma honra enorme.",
      color: "#1f1720",
      initials: "CA",
      badge: "Artilheiro de Ouro",
      photo: "https://static.gazetaesportiva.com/uploads/imagem/2020/07/01/00150759.jpg"
    },
    {
      name: "Lugano",
      position: "Zagueiro",
      period: "2003 – 2006 · 2016 – 2017",
      number: "05",
      games: 213,
      goals: 13,
      quote: "A raça do São Paulo não se negocia.",
      color: "#211019",
      initials: "DL",
      badge: "Xerife"
    }
  ],
  carousel: [
    {
      img: "https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?w=1200&q=80",
      year: "1992",
      title: "Mundial de Tóquio",
      caption: "Raí comanda o São Paulo na vitória sobre o Barcelona e na conquista do primeiro Mundial."
    },
    {
      img: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80",
      year: "1993",
      title: "Bicampeão mundial",
      caption: "O Tricolor supera o Milan e confirma sua força no cenário internacional."
    },
    {
      img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80",
      year: "2005",
      title: "A geração de ouro",
      caption: "Rogério Ceni ergue a taça da Libertadores e prepara o time para mais uma glória mundial."
    },
    {
      img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80",
      year: "2023",
      title: "Copa do Brasil",
      caption: "O São Paulo conquista uma taça inédita e celebra com a torcida no Morumbi."
    }
  ],
  lineups: {
    1992: {
      title: "Campeão Mundial 1992",
      coach: "Técnico: Telê Santana",
      formation: "4-4-2",
      context: "A primeira grande conquista internacional do Tricolor.",
      rows: [
        ["Zetti"],
        ["Vítor", "Adílson", "Ronaldão", "Nelsinho"],
        ["Pintado", "Toninho Cerezo", "Müller", "Raí"],
        ["Palhinha", "Elivélton"]
      ],
      bench: ["Ronaldo", "Leonardo", "Sérgio"]
    },
    2005: {
      title: "Campeão Mundial 2005",
      coach: "Técnico: Paulo Autuori",
      formation: "3-5-2",
      context: "Libertadores e Mundial no mesmo ano.",
      rows: [
        ["Rogério Ceni"],
        ["Fabão", "Edcarlos", "Alex Silva"],
        ["Cicinho", "Mineiro", "Josué", "Júnior"],
        ["Danilo"],
        ["Amoroso", "Aloísio"]
      ],
      bench: ["Richarlyson", "Souza", "Luís Fabiano"]
    }
  },
  stats: {
    scorers: {
      title: "Top artilheiros",
      subtitle: "Gols marcados na história do São Paulo",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Serginho Chulapa", value: 242, detail: "1973–1982" },
        { name: "Gino Orlando", value: 233, detail: "1953–1962" },
        { name: "Luis Fabiano", value: 212, detail: "2001–2015" },
        { name: "Rogério Ceni", value: 131, detail: "1993–2015" }
      ]
    },
    assists: {
      title: "Top assistentes",
      subtitle: "Assistências registradas no São Paulo",
      unit: "assistências",
      icon: "🎯",
      items: [
        { name: "Raí", value: 96, detail: "1987–1998" },
        { name: "Kaká", value: 48, detail: "2001–2014" },
        { name: "Rogério Ceni", value: 41, detail: "1993–2015" },
        { name: "Danilo", value: 37, detail: "2004–2006" }
      ]
    },
    games: {
      title: "Mais jogos",
      subtitle: "Partidas disputadas pelo São Paulo",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Rogério Ceni", value: 1237, detail: "Goleiro · 1993–2015" },
        { name: "Valdir Peres", value: 617, detail: "Goleiro · 1973–1984" },
        { name: "Nelsinho", value: 512, detail: "Lateral · 1970–1980" },
        { name: "Müller", value: 386, detail: "Atacante · 1984–1996" }
      ]
    },
    saves: {
      title: "Defesas de pênaltis",
      subtitle: "Levantamento histórico do clube",
      unit: "pênaltis",
      icon: "🧤",
      items: [
        { name: "Rogério Ceni", value: 51, detail: "1993–2015" },
        { name: "Zetti", value: 18, detail: "1990–1996" },
        { name: "Waldir Peres", value: 15, detail: "1973–1984" },
        { name: "Sérgio", value: 8, detail: "1990–1997" }
      ]
    }
  }
};
