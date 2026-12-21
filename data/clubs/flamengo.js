/**
 * @fileoverview Conteúdo da página histórica do Clube de Regatas do Flamengo.
 * O formato de cada campo está documentado em data/clubs/index.js (ClubData).
 * Campos que aceitam HTML: subtitle e quote. Todos os outros são texto puro.
 */

/** @type {import('./index.js').ClubData} */
export default {
  name: "Clube de Regatas do Flamengo",
  shortName: "FLA",
  founded: "Desde 1895",
  crest: "https://crests.football-data.org/1783.png",
  theme: "club--flamengo",
  autoTheme: true,
  heroLines: ["Clube", "Flamengo"],
  subtitle: "A história do Rubro-Negro,<br>uma paixão que move multidões pelo Brasil.",
  heroStats: [
    { target: 8, label: "Brasileiros" },
    { target: 3, label: "Libertadores" },
    { target: 5, label: "Copas do Brasil" },
    { target: 42000000, label: "Torcedores no Brasil" }
  ],
  timelineIntro: "Do remo ao futebol, uma história de títulos, ídolos e uma das maiores torcidas do mundo.",
  idolsIntro: "Os craques que transformaram o vermelho e preto em uma paixão nacional.",
  momentsIntro: "Jogos, finais e gerações que fizeram o Maracanã virar templo rubro-negro.",
  quote: "“Ser Flamengo é uma paixão<br>que não cabe em uma só vida.”",
  timeline: [
    {
      year: "1895",
      title: "Fundação",
      text: "O Clube de Regatas do Flamengo é fundado no Rio de Janeiro e constrói uma identidade popular que atravessa o esporte brasileiro."
    },
    {
      year: "1912",
      title: "O futebol rubro-negro",
      text: "O futebol entra oficialmente na história do clube e começa a formar a tradição que levaria o Flamengo ao topo do país."
    },
    {
      year: "1981",
      title: "A geração de Zico",
      text: "Com Zico, Júnior, Nunes e Adílio, o Flamengo conquista a Libertadores e o Mundial em uma temporada inesquecível."
    },
    {
      year: "1987",
      title: "Campeão Brasileiro",
      text: "A geração de Zico conquista mais um título nacional e consolida o Flamengo como potência do futebol brasileiro."
    },
    {
      year: "2019",
      title: "A dupla coroa",
      text: "Com Jorge Jesus, Gabigol e Bruno Henrique, o Flamengo vence a Libertadores e o Brasileirão em um fim de temporada histórico."
    },
    {
      year: "2022",
      title: "Tricampeão da América",
      text: "O Rubro-Negro vence o Athletico-PR em Guayaquil e conquista sua terceira Libertadores."
    }
  ],
  titles: [
    {
      count: 8,
      name: "Campeonato Brasileiro",
      years: "1980 · 1982 · 1983 · 1987 · 1992 · 2009 · 2019 · 2020"
    },
    { count: 39, name: "Campeonato Carioca", years: "1914 · 1920 · 1978 · 2000 · 2014 · 2019 · 2024" },
    { count: 3, name: "Copa Libertadores", years: "1981 · 2019 · 2022" },
    { count: 5, name: "Copa do Brasil", years: "1990 · 2006 · 2013 · 2022 · 2024" },
    { count: 1, name: "Mundial de Clubes", years: "1981" },
    { count: 2, name: "Supercopa Libertadores", years: "1991 · 2020" }
  ],
  idols: [
    {
      name: "Zico",
      position: "Meia-atacante",
      period: "1971 – 1983 · 1985 – 1989",
      number: "10",
      games: 732,
      goals: 508,
      quote: "O Flamengo é a minha vida.",
      color: "#8c1019",
      initials: "ZI",
      badge: "Galinho de Quintino",
      photo: "https://cdn-img.staticzz.com/img/planteis/new/27/97/12797_zico_20240519215736.jpg"
    },
    {
      name: "Gabigol",
      position: "Centroavante",
      period: "2019 – 2024",
      number: "09",
      games: 305,
      goals: 161,
      quote: "Hoje tem gol do Gabigol.",
      color: "#71131b",
      initials: "GB",
      badge: "Herói de 2019",
      photo: "https://static1.purepeople.com.br/articles/5/35/87/65/%40/4110001-gabigol-tem-recebido-diversas-homenagens-580x0-2.jpg"
    },
    {
      name: "Bruno Henrique",
      position: "Atacante",
      period: "2019 – atual",
      number: "27",
      games: 260,
      goals: 96,
      quote: "O Flamengo me deu uma história para contar.",
      color: "#5c1119",
      initials: "BH",
      badge: "Raio Rubro-Negro",
      photo: "https://www.ogol.com.br/img/planteis/new/34/72/14253472_bruno_henrique_20250616144801.jpg"
    },
    {
      name: "Júnior",
      position: "Lateral-esquerdo",
      period: "1974 – 1984 · 1989 – 1993",
      number: "05",
      games: 876,
      goals: 77,
      quote: "O Flamengo joga com a alma da torcida.",
      color: "#53131a",
      initials: "JU",
      badge: "Maestro da lateral"
    },
    {
      name: "Adriano",
      position: "Centroavante",
      period: "2000 – 2001 · 2009 – 2010",
      number: "10",
      games: 94,
      goals: 46,
      quote: "O Maracanã sempre foi diferente para mim.",
      color: "#76131a",
      initials: "AD",
      badge: "Imperador"
    },
    {
      name: "Petkovic",
      position: "Meia",
      period: "2000 – 2002 · 2009 – 2011",
      number: "10",
      games: 198,
      goals: 57,
      quote: "A camisa do Flamengo tem uma energia única.",
      color: "#4b151b",
      initials: "PE",
      badge: "Maestro sérvio"
    }
  ],
  carousel: [
    {
      img: "https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?w=1200&q=80",
      year: "1981",
      title: "O mundo é rubro-negro",
      caption: "Zico e sua geração vencem o Liverpool e conquistam o Mundial em Tóquio."
    },
    {
      img: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80",
      year: "2019",
      title: "A noite de Lima",
      caption: "Dois gols de Gabigol viram a final e dão ao Flamengo sua segunda Libertadores."
    },
    {
      img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80",
      year: "2019",
      title: "Campeão brasileiro",
      caption: "A torcida celebra uma campanha dominante e uma das equipes mais marcantes do século."
    },
    {
      img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80",
      year: "2022",
      title: "Tricampeão da América",
      caption: "Pedro e companhia vencem o Athletico-PR e levantam mais uma taça continental."
    }
  ],
  lineups: {
    1981: {
      title: "Campeão Mundial 1981",
      coach: "Técnico: Paulo César Carpegiani",
      formation: "4-2-3-1",
      context: "A geração de Zico conquista a América e o mundo.",
      rows: [
        ["Raul"],
        ["Leandro", "Marinho", "Mozer", "Júnior"],
        ["Andrade", "Adílio"],
        ["Tita", "Zico", "Lico"],
        ["Nunes"]
      ],
      bench: ["Cantarele", "Vítor", "Chiquinho"]
    },
    2019: {
      title: "Campeão da Libertadores 2019",
      coach: "Técnico: Jorge Jesus",
      formation: "4-4-2",
      context: "A virada histórica em Lima e a segunda Libertadores.",
      rows: [
        ["Diego Alves"],
        ["Rafinha", "Pablo Marí", "Rodrigo Caio", "Filipe Luís"],
        ["Gerson", "Arão", "Everton Ribeiro", "Bruno Henrique"],
        ["Gabigol", "De Arrascaeta"]
      ],
      bench: ["Diego", "Vitinho", "Reinier"]
    }
  },
  stats: {
    scorers: {
      title: "Top artilheiros",
      subtitle: "Gols marcados na história do Flamengo",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Zico", value: 508, detail: "1971–1989" },
        { name: "Dida", value: 264, detail: "1954–1963" },
        { name: "Henrique", value: 216, detail: "1954–1963" },
        { name: "Gabigol", value: 161, detail: "2019–2024" }
      ]
    },
    assists: {
      title: "Top assistentes",
      subtitle: "Assistências registradas no Flamengo",
      unit: "assistências",
      icon: "🎯",
      items: [
        { name: "Zico", value: 245, detail: "1971–1989" },
        { name: "Júnior", value: 141, detail: "1974–1993" },
        { name: "Arrascaeta", value: 89, detail: "2019–atual" },
        { name: "Everton Ribeiro", value: 75, detail: "2017–2023" }
      ]
    },
    games: {
      title: "Mais jogos",
      subtitle: "Partidas disputadas pelo Flamengo",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Júnior", value: 876, detail: "Lateral · 1974–1993" },
        { name: "Zico", value: 732, detail: "Meia · 1971–1989" },
        { name: "Adílio", value: 617, detail: "Meia · 1975–1987" },
        { name: "Andrade", value: 569, detail: "Volante · 1976–1988" }
      ]
    },
    saves: {
      title: "Defesas de pênaltis",
      subtitle: "Levantamento histórico do clube",
      unit: "pênaltis",
      icon: "🧤",
      items: [
        { name: "Diego Alves", value: 20, detail: "2017–2022" },
        { name: "Bruno", value: 16, detail: "2006–2012" },
        { name: "Raul", value: 13, detail: "1972–1983" },
        { name: "Cantarele", value: 11, detail: "1973–1983" }
      ]
    }
  }
};
