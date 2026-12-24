/**
 * @fileoverview Conteúdo da página histórica do Sport Club Corinthians Paulista.
 * O formato de cada campo está documentado em data/clubs/index.js (ClubData).
 * Campos que aceitam HTML: subtitle e quote. Todos os outros são texto puro.
 */

/** @type {import('./index.js').ClubData} */
export default {
  name: "Sport Club Corinthians Paulista",
  shortName: "SCCP",
  founded: "Desde 1910",
  crest: "https://crests.football-data.org/1779.png",
  theme: "club--corinthians",
  heroLines: ["Sport Club", "Corinthians", "Paulista"],
  subtitle: "A história do povo que mais sofre<br>e mais conquista no futebol brasileiro.",
  heroStats: [
    { target: 7, label: "Títulos Brasileiros" },
    { target: 1, label: "Libertadores" },
    { target: 2, label: "Mundiais" },
    { target: 4, label: "Copas do Brasil" }
  ],
  timelineIntro: "Mais de um século de glória, luta e paixão.",
  idolsIntro: "Os que vestiram a camisa e viraram religião.",
  momentsIntro: "Cenas que ficaram para sempre na memória da Fiel.",
  quote: '"Ser corinthiano é uma <em>religião</em>.<br>É acreditar mesmo quando tudo parece impossível."',
  featuredLineup: 2012,
  timeline: [
    {
      year: "1910",
      title: "Fundação",
      text: "Em 1º de setembro de 1910, operários do bairro do Bom Retiro, em São Paulo, fundaram o Sport Club Corinthians Paulista. O nome homenageia o Corinthian FC, time inglês que excursionava pelo Brasil naquele ano."
    },
    {
      year: "1914",
      title: "Primeiro título",
      text: "Apenas quatro anos depois da fundação, o Corinthians conquista o seu primeiro Campeonato Paulista. Seria o primeiro de mais de 30 títulos estaduais."
    },
    {
      year: "1954",
      title: "Campeão do IV Centenário",
      text: "O Corinthians vence o Paulista de 1954, ano em que a cidade de São Paulo completou 400 anos. Depois dessa conquista, o clube passaria quase 23 anos sem o título estadual."
    },
    {
      year: "1977",
      title: "Fim do jejum",
      text: "Em 13 de outubro de 1977, o gol de Basílio contra a Ponte Preta, no Morumbi, encerra a fila de quase 23 anos sem o Campeonato Paulista."
    },
    {
      year: "1982",
      title: "Democracia Corinthiana",
      text: "No início dos anos 1980, jogadores como Sócrates, Wladimir e Casagrande lideram a Democracia Corinthiana, movimento em que elenco e funcionários votavam as decisões do futebol. O time foi campeão paulista em 1982 e 1983."
    },
    {
      year: "1990",
      title: "Primeiro Brasileiro",
      text: "Com Neto em grande fase, o Corinthians conquista o seu primeiro Campeonato Brasileiro. Na final, venceu o São Paulo duas vezes; no jogo decisivo, no Morumbi, o gol foi de Tupãzinho."
    },
    {
      year: "1995",
      title: "Copa do Brasil",
      text: "O Corinthians vence o Grêmio nos dois jogos da final, 2 a 1 no Pacaembu e 1 a 0 em Porto Alegre, com gol de Marcelinho Carioca, e conquista a sua primeira Copa do Brasil."
    },
    {
      year: "2000",
      title: "Campeão Mundial",
      text: "Em janeiro de 2000, no Maracanã, o Corinthians empata em 0 a 0 com o Vasco na final e vence nos pênaltis por 4 a 3, conquistando o primeiro Mundial de Clubes da FIFA."
    },
    {
      year: "2008",
      title: "A volta por cima",
      text: "Rebaixado em 2007, o Corinthians é campeão da Série B de 2008. Em 2009, já com Ronaldo, conquista o Campeonato Paulista e a Copa do Brasil."
    },
    {
      year: "2012",
      title: "Libertadores invicta",
      text: "O Corinthians conquista a sua primeira Libertadores sem perder nenhum jogo. Na final, empatou com o Boca Juniors na Bombonera (gol de Romarinho) e venceu por 2 a 0 no Pacaembu, com dois gols de Emerson Sheik."
    },
    {
      year: "2012",
      title: "Bicampeão Mundial",
      text: "Em Yokohama, no Japão, o Corinthians vence o Chelsea por 1 a 0, com gol de Paolo Guerrero, e conquista o segundo Mundial. Cássio é eleito o melhor jogador do torneio."
    },
    {
      year: "2014",
      title: "Arena Corinthians",
      text: "O estádio do clube, em Itaquera, é inaugurado e recebe a abertura da Copa do Mundo de 2014. Desde 2020 ele se chama Neo Química Arena."
    },
    {
      year: "2025",
      title: "Tetra da Copa do Brasil",
      text: "Campeão paulista em 2025, o Corinthians fecha o ano com a quarta Copa do Brasil: 0 a 0 com o Vasco na Neo Química Arena e 2 a 1 no Maracanã, com gols de Yuri Alberto e Memphis Depay."
    }
  ],
  titles: [
    { count: 7, name: "Campeonato Brasileiro", years: "1990 · 1998 · 1999 · 2005 · 2011 · 2015 · 2017" },
    {
      count: 31,
      name: "Campeonato Paulista",
      years: "1914 · 1922 · 1929 ... · 2013 · 2017 · 2018 · 2019 · 2025"
    },
    { count: 4, name: "Copa do Brasil", years: "1995 · 2002 · 2009 · 2025" },
    { count: 1, name: "Copa Libertadores", years: "2012" },
    { count: 2, name: "Mundial de Clubes FIFA", years: "2000 · 2012" },
    { count: 1, name: "Recopa Sul-Americana", years: "2013" }
  ],
  // Números dos ídolos (jogos e gols pelo Corinthians), conferidos em dez/2026:
  // - Sócrates e Marcelinho: gols do ranking do Lance! (lance.com.br/corinthians/artilheiros-corinthians.html)
  // - Wladimir e Cássio: jogos do ranking do Lance! (set/2026); Wladimir 32 gols e Rivellino 474 jogos/144 gols: Meu Timão
  // - Cássio: 32 pênaltis defendidos (Goal, mai/2024); saiu para o Cruzeiro em 2024
  // - Guerrero: 130 jogos e 54 gols (Meu Timão; o Trivela fala em 55); Jadson: 245 jogos e 50 gols (Meu Timão)
  idols: [
    {
      name: "Sócrates",
      position: "Meia",
      period: "1978 – 1984",
      number: "8",
      games: 297,
      goals: 172,
      highlight: "Líder da Democracia Corinthiana, foi campeão paulista em 1979, 1982 e 1983.",
      color: "#1a3a1a",
      initials: "DR",
      badge: "Democracia Corinthiana",
      photo: "assets/img/corinthians/socrates.webp",
      photoCredit: {
        author: "Jorge Henrique Singh",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Socrates_(futebolista)_participando_do_movimento_pol%C3%ADtico_Diretas_J%C3%A1.jpg"
      }
    },
    {
      name: "Marcelinho Carioca",
      position: "Meia-atacante",
      period: "1994 – 2001 · 2006",
      number: "7",
      games: 433,
      goals: 206,
      highlight: "Fez o gol do título da Copa do Brasil de 1995 e foi campeão brasileiro em 1998 e 1999.",
      color: "#1a1a2e",
      initials: "MC",
      badge: "Pé de Anjo",
      photo: "assets/img/corinthians/marcelinho-carioca.webp",
      photoCredit: {
        author: "Ricardo Stuckert/PR",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Marcelinho_Carioca.JPG"
      }
    },
    {
      name: "Ronaldo Fenômeno",
      position: "Centroavante",
      period: "2009 – 2011",
      number: "9",
      games: 69,
      goals: 35,
      highlight: "Em 2009, ajudou o Corinthians a conquistar o Campeonato Paulista e a Copa do Brasil.",
      color: "#1f1a00",
      initials: "R9",
      badge: "O Fenômeno",
      photo: "assets/img/corinthians/ronaldo.webp",
      photoCredit: {
        author: "Ricardo Stuckert",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Ronaldo2009Corinthians.jpg"
      }
    },
    {
      name: "Cássio",
      position: "Goleiro",
      period: "2012 – 2024",
      number: "12",
      games: 712,
      goals: 0,
      secondaryStat: { value: 32, label: "pênaltis def." },
      highlight: "Eleito o melhor jogador do Mundial de 2012, é o goleiro que mais defendeu pênaltis pelo clube.",
      color: "#1a0a0a",
      initials: "CA",
      badge: "Melhor do Mundial 2012",
      photo: "assets/img/corinthians/cassio.webp",
      photoCredit: {
        author: "SOCCER DIGITAL",
        license: "CC0",
        url: "https://commons.wikimedia.org/wiki/File:Cassio-Corinthians-jul-2022.jpg"
      }
    },
    {
      name: "Paolo Guerrero",
      position: "Centroavante",
      period: "2012 – 2015",
      number: "9",
      games: 130,
      goals: 54,
      highlight: "Marcou o gol do título mundial contra o Chelsea, em Yokohama, em 2012.",
      color: "#1a0d00",
      initials: "PG",
      badge: "Herói do Mundial 2012",
      photo: "assets/img/corinthians/guerrero.webp",
      photoCredit: {
        author: "Tomofumi Kitano",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Paolo_Guerrero_with_Corinthians_celebrate_FIFA_Club_World_Cup_win_(cropped).jpg"
      }
    },
    {
      name: "Rivellino",
      position: "Meia",
      period: "1965 – 1974",
      number: "10",
      games: 474,
      goals: 144,
      highlight: "Craque da Seleção tricampeã mundial em 1970, defendeu o Corinthians por quase uma década.",
      color: "#0a1a2a",
      initials: "RI",
      badge: "Reizinho do Parque",
      photo: "assets/img/corinthians/rivellino.webp",
      photoCredit: {
        author: "Alessandro Sabatini",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Rivellino_1970.jpg"
      }
    },
    {
      name: "Wladimir",
      position: "Lateral-esquerdo",
      period: "1972 – 1985 · 1987",
      number: "6",
      games: 806,
      goals: 32,
      highlight: "É o jogador que mais vestiu a camisa do clube e foi um dos líderes da Democracia Corinthiana.",
      color: "#001a1a",
      initials: "WL",
      badge: "Recordista de jogos"
    },
    {
      name: "Jadson",
      position: "Meia",
      period: "2014 – 2015 · 2017 – 2019",
      number: "10",
      games: 245,
      goals: 50,
      highlight: "Campeão brasileiro em 2015 e 2017; no jogo do título de 2017, marcou o terceiro gol contra o Fluminense.",
      color: "#1a1500",
      initials: "JD",
      badge: "Bicampeão brasileiro",
      photo: "assets/img/corinthians/jadson.webp",
      photoCredit: {
        author: "Wh15oSer10us",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:JadsonRodriguesCorinthians.png"
      }
    }
  ],
  // Fotos do Wikimedia Commons (licenças livres), baixadas em dez/2026 para assets/img/corinthians/.
  carousel: [
    {
      img: "assets/img/corinthians/socrates-diretas-ja.webp",
      year: "1982",
      title: "Democracia Corinthiana",
      caption: "Sócrates, Wladimir e Casagrande lideram o movimento em que o elenco votava as decisões do clube, campeão paulista em 1982 e 1983.",
      alt: "Sócrates discursa no comício das Diretas Já em São Paulo, em abril de 1984",
      credit: {
        author: "Jorge Henrique Singh",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Socrates_(futebolista)_participando_do_movimento_pol%C3%ADtico_Diretas_J%C3%A1.jpg"
      }
    },
    {
      img: "assets/img/corinthians/morumbi-1970.webp",
      year: "1990",
      title: "Primeiro Brasileiro",
      caption: "O gol de Tupãzinho contra o São Paulo, no Morumbi, dá ao Corinthians o seu primeiro título brasileiro.",
      alt: "Vista aérea do Morumbi em janeiro de 1970",
      credit: {
        author: "Arquivo Nacional",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_do_Est%C3%A1dio_do_Morumbi,_23_jan_1970.tif"
      }
    },
    {
      img: "assets/img/corinthians/maracana-2008.webp",
      year: "2000",
      title: "Campeão Mundial",
      caption: "No Maracanã, o Corinthians empata com o Vasco na final e conquista nos pênaltis o primeiro Mundial de Clubes da FIFA.",
      alt: "O Maracanã em 2008, antes da reforma para a Copa de 2014",
      credit: {
        author: "Rodrigo Soldon",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Maracan%C3%A3_(3345360655).jpg"
      }
    },
    {
      img: "assets/img/corinthians/copa-do-brasil-2009.webp",
      year: "2009",
      title: "Fenômeno na Fiel",
      caption: "Ronaldo chega ao Corinthians e conquista o Campeonato Paulista e a Copa do Brasil de 2009.",
      alt: "O presidente Lula recebe Ronaldo e o elenco com a taça da Copa do Brasil no Palácio da Alvorada, em julho de 2009",
      credit: {
        author: "Fabio Rodrigues Pozzebom/ABr",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Corinthians_at_Pal%C3%A1cio_da_Alvorada_2009-07-02_2.jpg"
      }
    },
    {
      img: "assets/img/corinthians/libertadores-2012-torcida.webp",
      year: "2012",
      title: "Libertadores da América",
      caption: "Com dois gols de Emerson Sheik no Pacaembu, o Corinthians vence o Boca Juniors e conquista a Libertadores invicto.",
      alt: "A torcida comemora o título da Libertadores, em julho de 2012",
      credit: {
        author: "Circuito Fora do Eixo",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:FielCelebrandoLibertadores.jpg"
      }
    },
    {
      img: "assets/img/corinthians/mundial-2012.webp",
      year: "2012",
      title: "Bicampeão Mundial",
      caption: "Em Yokohama, o gol de Paolo Guerrero e as defesas de Cássio garantem o 1 a 0 sobre o Chelsea e o bicampeonato mundial.",
      alt: "O elenco comemora no pódio do Mundial de Clubes, em Yokohama",
      credit: {
        author: "Tomofumi Kitano",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Corinthians_Club_World_Cup_2012.jpg"
      }
    },
    {
      img: "assets/img/corinthians/arena-2014.webp",
      year: "2014",
      title: "Arena Corinthians",
      caption: "O estádio do clube, em Itaquera, é inaugurado e recebe a abertura da Copa do Mundo. Hoje se chama Neo Química Arena.",
      alt: "A Arena Corinthians na véspera da abertura da Copa do Mundo de 2014",
      credit: {
        author: "Marcello Casal Jr/ABr",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Itaquer%C3%A3o_externa.jpg"
      }
    }
  ],
  // Escalações dos jogos decisivos de cada título, com a fonte de cada uma.
  lineups: {
    1990: {
      title: "Campeão Brasileiro 1990",
      coach: "Técnico: Nelsinho Baptista",
      formation: "4-4-2",
      context: "Jogo decisivo da final: São Paulo 0 x 1 Corinthians, no Morumbi, com gol de Tupãzinho. Primeiro título brasileiro do clube.",
      rows: [
        ["Ronaldo"],
        ["Giba", "Marcelo Djian", "Guinei", "Jacenir"],
        ["Márcio", "Wilson Mano", "Neto", "Fabinho"],
        ["Tupãzinho", "Mauro"]
      ],
      subs: ["Ezequiel", "Paulo Sérgio"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1990_-_S%C3%A9rie_A" }
    },
    1998: {
      title: "Campeão Brasileiro 1998",
      coach: "Técnico: Vanderlei Luxemburgo",
      formation: "4-4-2",
      context: "Terceiro jogo da final: Corinthians 2 x 0 Cruzeiro, no Morumbi, com gols de Edílson e Marcelinho Carioca.",
      rows: [
        ["Nei"],
        ["Índio", "Batata", "Gamarra", "Sylvinho"],
        ["Vampeta", "Rincón", "Ricardinho", "Marcelinho Carioca"],
        ["Mirandinha", "Edílson"]
      ],
      subs: ["Cris", "Amaral", "Dinei"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1998_-_S%C3%A9rie_A" }
    },
    1999: {
      title: "Campeão Brasileiro 1999",
      coach: "Técnico: Oswaldo de Oliveira",
      formation: "4-4-2",
      context: "Terceiro jogo da final: 0 a 0 com o Atlético-MG, no Morumbi. Segundo Brasileiro seguido do clube.",
      rows: [
        ["Dida"],
        ["Índio", "João Carlos", "Márcio Costa", "Kléber"],
        ["Gilmar", "Vampeta", "Rincón", "Ricardinho"],
        ["Marcelinho Carioca", "Edílson"]
      ],
      subs: ["Edu", "Marcos Senna", "Dinei"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1999_-_S%C3%A9rie_A" }
    },
    2000: {
      title: "Campeão Mundial 2000",
      coach: "Técnico: Oswaldo de Oliveira",
      formation: "4-4-2",
      context: "Final do primeiro Mundial de Clubes da FIFA, em 14 de janeiro de 2000, no Maracanã: 0 a 0 com o Vasco e 4 a 3 nos pênaltis.",
      rows: [
        ["Dida"],
        ["Índio", "Adílson Batista", "Fábio Luciano", "Kléber"],
        ["Vampeta", "Rincón", "Marcelinho Carioca", "Ricardinho"],
        ["Edílson", "Luizão"]
      ],
      subs: ["Edu", "Gilmar Fubá", "Fernando Baiano"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2000_FIFA_Club_World_Championship_final" }
    },
    2002: {
      title: "Copa do Brasil 2002",
      coach: "Técnico: Carlos Alberto Parreira",
      formation: "4-3-3",
      context: "Jogo de ida da final: Corinthians 2 x 1 Brasiliense, no Morumbi, com dois gols de Deivid. Na volta, 1 a 1 em Taguatinga.",
      rows: [
        ["Dida"],
        ["Rogério", "Anderson", "Fábio Luciano", "Kléber"],
        ["Fabrício", "Vampeta", "Ricardinho"],
        ["Leandro", "Gil", "Deivid"]
      ],
      source: { name: "Gazeta Esportiva", url: "https://www.gazetaesportiva.com/times/corinthians/ha-18-anos-corinthians-vencia-jogo-de-ida-da-final-e-encaminhava-titulo-da-copa-do-brasil/" }
    },
    2009: {
      title: "Copa do Brasil 2009",
      coach: "Técnico: Mano Menezes",
      formation: "4-2-3-1",
      context: "Time-base da campanha. Na final, 2 a 0 no Internacional no Pacaembu e 2 a 2 no Beira-Rio, com gols de Jorge Henrique e André Santos.",
      rows: [
        ["Felipe"],
        ["Alessandro", "Chicão", "William", "André Santos"],
        ["Cristian", "Elias"],
        ["Jorge Henrique", "Douglas", "Dentinho"],
        ["Ronaldo"]
      ],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2009_Copa_do_Brasil" }
    },
    2011: {
      title: "Campeão Brasileiro 2011",
      coach: "Técnico: Tite",
      formation: "4-3-3",
      context: "Jogo do título, na última rodada: 0 a 0 com o Palmeiras, no Pacaembu. Quinto Brasileiro do clube.",
      rows: [
        ["Júlio César"],
        ["Alessandro", "Paulo André", "Leandro Castán", "Fábio Santos"],
        ["Paulinho", "Wallace", "Alex"],
        ["Willian", "Liedson", "Jorge Henrique"]
      ],
      source: { name: "Jornal de Brasília", url: "https://jornaldebrasilia.com.br/futebol/corinthians-segura-o-0-a-0-e-e-pentacampeao-no-brasileiro/" }
    },
    2012: {
      title: "Campeão Mundial 2012",
      coach: "Técnico: Tite",
      formation: "4-2-3-1",
      context: "Final do Mundial, em Yokohama: 1 a 0 no Chelsea, gol de Paolo Guerrero. No mesmo ano, o time conquistou a Libertadores invicto.",
      rows: [
        ["Cássio"],
        ["Alessandro", "Chicão", "Paulo André", "Fábio Santos"],
        ["Ralf", "Paulinho"],
        ["Jorge Henrique", "Danilo", "Emerson Sheik"],
        ["Paolo Guerrero"]
      ],
      subs: ["Juan Manuel Martínez", "Wallace"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2012_FIFA_Club_World_Cup_final" }
    },
    2015: {
      title: "Campeão Brasileiro 2015",
      coach: "Técnico: Tite",
      formation: "4-4-2",
      context: "Jogo do título: 1 a 1 com o Vasco, em São Januário, gol de Vagner Love. Sexto Brasileiro do clube.",
      rows: [
        ["Cássio"],
        ["Edílson", "Felipe", "Gil", "Guilherme Arana"],
        ["Ralf", "Elias", "Jadson", "Renato Augusto"],
        ["Malcom", "Vagner Love"]
      ],
      subs: ["Bruno Henrique", "Lucca", "Rodriguinho"],
      source: { name: "Lance!", url: "https://www.lance.com.br/brasileirao/hexa-corinthians-empata-com-vasco-garante-sexto-titulo-brasileiroa.html" }
    },
    2017: {
      title: "Campeão Brasileiro 2017",
      coach: "Técnico: Fábio Carille",
      formation: "4-2-3-1",
      context: "Jogo do título: Corinthians 3 x 1 Fluminense, na Arena, com dois gols de Jô e um de Jadson. Sétimo Brasileiro do clube.",
      rows: [
        ["Caíque França"],
        ["Fagner", "Pedro Henrique", "Pablo", "Guilherme Arana"],
        ["Gabriel", "Camacho"],
        ["Rodriguinho", "Clayson", "Romero"],
        ["Jô"]
      ],
      subs: ["Jadson"],
      source: { name: "Lance!", url: "https://www.lance.com.br/brasileirao/corinthians-fluminense-brasileiro-titulo.html" }
    },
    2025: {
      title: "Copa do Brasil 2025",
      coach: "Técnico: Dorival Júnior",
      formation: "4-4-2",
      context: "Jogo de volta da final: Vasco 1 x 2 Corinthians, no Maracanã, com gols de Yuri Alberto e Memphis Depay. Quarta Copa do Brasil do clube.",
      rows: [
        ["Hugo Souza"],
        ["Matheuzinho", "André Ramalho", "Gustavo Henrique", "Matheus Bidu"],
        ["Raniele", "José Martínez", "Maycon", "Breno Bidon"],
        ["Yuri Alberto", "Memphis Depay"]
      ],
      subs: ["André Carrillo", "Rodrigo Garro", "André", "Fabrizio Angileri", "João Pedro"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2025_Copa_do_Brasil_finals" }
    }
  },
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Cláudio", value: 306, detail: "1945–1957" },
        { name: "Baltazar", value: 270, detail: "Anos 1940 e 1950" },
        { name: "Teleco", value: 257, detail: "Anos 1930 e 1940" },
        { name: "Neco", value: 242, detail: "1913–1930" },
        { name: "Marcelinho Carioca", value: 206, detail: "Anos 1990 e 2000" },
        { name: "Servílio", value: 200, detail: "Anos 1930 e 1940" },
        { name: "Luizinho", value: 174, detail: "Anos 1950 e 1960" },
        { name: "Sócrates", value: 172, detail: "1978–1984" },
        { name: "Flávio", value: 170, detail: "Anos 1960" },
        { name: "Paulo", value: 147, detail: "Anos 1950" }
      ],
      source: { name: "Lance! (set/2024)", url: "https://www.lance.com.br/corinthians/artilheiros-corinthians.html" }
    },
    assists: {
      title: "Assistências no Século XXI",
      subtitle: "Levantamento de 2000 até maio de 2020 (não há registro confiável antes disso)",
      unit: "assistências",
      icon: "🎯",
      items: [
        { name: "Jadson", value: 63, detail: "Meia" },
        { name: "Gil", value: 43, detail: "Atacante · 263 jogos" },
        { name: "Fagner", value: 43, detail: "Lateral-direito · 349 jogos até 2020" },
        { name: "Kléber", value: 41, detail: "Lateral-esquerdo" },
        { name: "Danilo", value: 40, detail: "Meia" },
        { name: "Douglas", value: 31, detail: "Meia" },
        { name: "Renato Augusto", value: 30, detail: "Meia" },
        { name: "Elias", value: 30, detail: "Volante" },
        { name: "Ricardinho", value: 27, detail: "Meia" },
        { name: "Rogério", value: 26, detail: "Lateral-direito" }
      ],
      source: { name: "Goal (mai/2020)", url: "https://www.goal.com/br/not%C3%ADcias/corinthians-os-jogadores-lideres-em-assistencias-no-seculo/ygwmnscuv6dv1207a64qqcf46" }
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Partidas disputadas com a camisa alvinegra",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Wladimir", value: 806, detail: "Lateral-esquerdo · 1972–1985 · 1987" },
        { name: "Cássio", value: 712, detail: "Goleiro · 2012–2024" },
        { name: "Luizinho", value: 607, detail: "Atacante" },
        { name: "Ronaldo Giovanelli", value: 602, detail: "Goleiro · 1988–1998" },
        { name: "Zé Maria", value: 598, detail: "Lateral-direito" },
        { name: "Biro-Biro", value: 590, detail: "Meio-campista" },
        { name: "Fagner", value: 578, detail: "Lateral-direito · saiu em 2026" },
        { name: "Vaguinho", value: 551, detail: "Ponta-direita · 1971–1981" },
        { name: "Cláudio", value: 550, detail: "Ponta · 1945–1957" },
        { name: "Olavo", value: 507, detail: "Zagueiro" }
      ],
      source: { name: "Lance! (set/2026)", url: "https://www.lance.com.br/corinthians/corinthians-116-anos-os-10-atletas-com-mais-partidas.html" }
    },
    saves: {
      title: "Maiores Pegadores de Pênaltis",
      subtitle: "Inclui defesas em disputas de pênaltis · Hugo Souza atualizado até o Paulista de 2026 (Goal)",
      unit: "pênaltis",
      icon: "🧤",
      items: [
        { name: "Cássio", value: 32, detail: "Goleiro · 2012–2024" },
        { name: "Ronaldo Giovanelli", value: 27, detail: "Goleiro · 1988–1998" },
        { name: "Hugo Souza", value: 14, detail: "Goleiro · desde 2024" },
        { name: "Gylmar", value: 11, detail: "Goleiro" },
        { name: "Dida", value: 7, detail: "Goleiro · 1999–2002" }
      ],
      source: { name: "Soccerway (2025)", url: "https://br.soccerway.com/noticias/futebol-copa-do-brasil-sub-17-hugo-souza-ultrapassa-dida-em-penaltis-defendidos-no-corinthians-veja-top-5/lxFJ7Npf" }
    }
  }
};
