/**
 * @fileoverview Conteúdo da página histórica do Club de Regatas Vasco da Gama.
 * O formato de cada campo está documentado em data/clubs/index.js (ClubData).
 * Campos que aceitam HTML: subtitle e quote. Todos os outros são texto puro.
 */

/** @type {import('./index.js').ClubData} */
export default {
  name: "Club de Regatas Vasco da Gama",
  shortName: "VASCO",
  founded: "Desde 1898",
  crest: "https://crests.football-data.org/1780.png",
  theme: "club--vasco",
  autoTheme: true,
  heroLines: ["Vasco", "da Gama"],
  subtitle: "A história da Cruz de Malta,<br>um clube pioneiro, popular e imortal.",
  heroStats: [
    { target: 4, label: "Brasileiros" },
    { target: 1, label: "Libertadores" },
    { target: 1, label: "Copa do Brasil" },
    { target: 15000000, label: "Torcedores no Brasil" }
  ],
  timelineIntro: "Uma trajetória de pioneirismo, inclusão, craques e grandes conquistas no futebol brasileiro.",
  idolsIntro: "Ídolos que transformaram São Januário em um dos palcos mais tradicionais do país.",
  momentsIntro: "As camisas, viradas e conquistas que atravessaram gerações vascaínas.",
  quote: "“Ser vascaíno é ter a Cruz de Malta<br>como símbolo de coragem e resistência.”",
  timeline: [
    {
      year: "1898",
      title: "Fundação",
      text: "O clube nasce no Rio de Janeiro como uma agremiação dedicada ao remo e logo constrói uma das identidades mais fortes do esporte brasileiro."
    },
    {
      year: "1923",
      title: "Resposta histórica",
      text: "Com jogadores negros e operários, o Vasco conquista o Campeonato Carioca e desafia o elitismo que marcava o futebol da época."
    },
    {
      year: "1948",
      title: "Campeão sul-americano",
      text: "O Expresso da Vitória conquista o primeiro Campeonato Sul-Americano de Clubes, vencendo o River Plate na decisão."
    },
    {
      year: "1997",
      title: "Campeão Brasileiro",
      text: "Edmundo lidera uma campanha histórica e o Vasco conquista seu terceiro Campeonato Brasileiro."
    },
    {
      year: "1998",
      title: "Libertadores centenária",
      text: "No ano do centenário, o Vasco vence o Barcelona de Guayaquil e conquista a Copa Libertadores da América."
    },
    {
      year: "2000",
      title: "Copa Mercosul",
      text: "Em uma virada lendária contra o Palmeiras, o Vasco conquista a Mercosul em uma das finais mais emocionantes do futebol brasileiro."
    }
  ],
  titles: [
    { count: 4, name: "Campeonato Brasileiro", years: "1974 · 1989 · 1997 · 2000" },
    { count: 24, name: "Campeonato Carioca", years: "1923 · 1924 · 1945 · 1998 · 2016 · 2024" },
    { count: 1, name: "Copa Libertadores", years: "1998" },
    { count: 1, name: "Copa do Brasil", years: "2011" },
    { count: 1, name: "Copa Mercosul", years: "2000" },
    { count: 1, name: "Campeonato Sul-Americano", years: "1948" }
  ],
  idols: [
    {
      name: "Roberto Dinamite",
      position: "Centroavante",
      period: "1971 – 1979 · 1980 – 1992",
      number: "10",
      games: 1110,
      goals: 708,
      quote: "O Vasco é minha vida e São Januário é minha casa.",
      color: "#111820",
      initials: "RD",
      badge: "Maior ídolo",
      photo: "https://www.gazetadigital.com.br/storage/webdisco/2023/01/08/1200x900/8f9e21e9faa0ec4bd867cb6036d920a6.jpg"
    },
    {
      name: "Romário",
      position: "Atacante",
      period: "1985 – 1988 · 2000 – 2002",
      number: "11",
      games: 410,
      goals: 326,
      quote: "Em São Januário eu me sinto em casa.",
      color: "#17202a",
      initials: "RO",
      badge: "Baixinho",
      photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg/500px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg",
      photoCredit: "Rodrigo Viana/Senado Federal (CC BY 2.0)"
    },
    {
      name: "Edmundo",
      position: "Atacante",
      period: "1992 – 1995 · 1996 – 1997 · 1999 – 2000",
      number: "07",
      games: 241,
      goals: 138,
      quote: "O Vasco me deu a chance de ser eterno.",
      color: "#101820",
      initials: "ED",
      badge: "Animal",
      photo: "https://cdn.jornaldebrasilia.com.br/wp-content/uploads/2024/10/13103334/edmundo.jpeg"
    },
    {
      name: "Juninho Pernambucano",
      position: "Meia",
      period: "1995 – 2001 · 2013",
      number: "08",
      games: 295,
      goals: 75,
      quote: "A camisa do Vasco tem uma força diferente.",
      color: "#1a2028",
      initials: "JP",
      badge: "Reizinho da Colina",
      photo: "https://vascaino.net/wp-content/uploads/2021/05/show_1.jpg"
    },
    {
      name: "Barbosa",
      position: "Goleiro",
      period: "1945 – 1955 · 1958 – 1960",
      number: "01",
      games: 485,
      goals: 0,
      secondaryStat: { value: 27, label: "pênaltis def." },
      quote: "O Vasco foi a maior paixão da minha carreira.",
      color: "#20242a",
      initials: "BA",
      badge: "Expresso da Vitória"
    },
    {
      name: "Bebeto",
      position: "Atacante",
      period: "1989 – 1992",
      number: "07",
      games: 123,
      goals: 54,
      quote: "Foi no Vasco que vivi anos inesquecíveis.",
      color: "#18232c",
      initials: "BE",
      badge: "Artilheiro da Colina"
    }
  ],
  carousel: [
    {
      img: "https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?w=1200&q=80",
      year: "1948",
      title: "Expresso da Vitória",
      caption: "O Vasco vence o River Plate e conquista o primeiro grande título continental."
    },
    {
      img: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80",
      year: "1997",
      title: "Edmundo em estado de graça",
      caption: "O Animal conduz o Vasco ao título brasileiro com uma campanha histórica."
    },
    {
      img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80",
      year: "1998",
      title: "A Libertadores do centenário",
      caption: "A Cruz de Malta conquista a América no ano em que completa cem anos."
    },
    {
      img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80",
      year: "2000",
      title: "A virada da Mercosul",
      caption: "Uma reação inesquecível contra o Palmeiras entra para a história vascaína."
    }
  ],
  lineups: {
    1948: {
      title: "Campeão Sul-Americano 1948",
      coach: "Técnico: Flávio Costa",
      formation: "2-3-5",
      context: "O Expresso da Vitória vence o River Plate no Chile.",
      rows: [
        ["Barbosa"],
        ["Ely", "Augusto"],
        ["Maneca", "Danilo", "Jorge"],
        ["Djalma", "Friaça", "Chico", "Ademir", "Moisés"]
      ],
      bench: ["Wilson", "Lelé", "Ipojucan"]
    },
    1998: {
      title: "Campeão da Libertadores 1998",
      coach: "Técnico: Antônio Lopes",
      formation: "4-4-2",
      context: "O título continental no ano do centenário.",
      rows: [
        ["Carlos Germano"],
        ["Vágner", "Mauro Galvão", "Odvan", "Felipe"],
        ["Luisinho", "Nasa", "Juninho", "Ramón"],
        ["Donizete", "Luizão"]
      ],
      bench: ["Pedrinho", "Edmundo"]
    }
  },
  stats: {
    scorers: {
      title: "Top artilheiros",
      subtitle: "Gols marcados na história do Vasco",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Roberto Dinamite", value: 708, detail: "1971–1992" },
        { name: "Romário", value: 326, detail: "1985–2002" },
        { name: "Ademir de Menezes", value: 301, detail: "1942–1945" },
        { name: "Edmundo", value: 138, detail: "1992–2000" }
      ]
    },
    assists: {
      title: "Top assistentes",
      subtitle: "Assistências registradas no Vasco",
      unit: "assistências",
      icon: "🎯",
      items: [
        { name: "Juninho Pernambucano", value: 82, detail: "1995–2013" },
        { name: "Pedrinho", value: 65, detail: "1995–2008" },
        { name: "Romário", value: 54, detail: "1985–2002" },
        { name: "Felipe", value: 49, detail: "1996–2012" }
      ]
    },
    games: {
      title: "Mais jogos",
      subtitle: "Partidas disputadas pelo Vasco",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Roberto Dinamite", value: 1110, detail: "Atacante · 1971–1992" },
        { name: "Barbosa", value: 485, detail: "Goleiro · 1945–1960" },
        { name: "Romário", value: 410, detail: "Atacante · 1985–2002" },
        { name: "Mauro Galvão", value: 397, detail: "Zagueiro · 1987–2000" }
      ]
    },
    saves: {
      title: "Defesas de pênaltis",
      subtitle: "Levantamento histórico do clube",
      unit: "pênaltis",
      icon: "🧤",
      items: [
        { name: "Carlos Germano", value: 32, detail: "1991–2000" },
        { name: "Barbosa", value: 27, detail: "1945–1960" },
        { name: "Fernando Prass", value: 19, detail: "2009–2012" },
        { name: "Mazaropi", value: 14, detail: "1970–1984" }
      ]
    }
  }
};
