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
  subtitle: "A história do Tricolor Paulista,<br>tricampeão do mundo e da América.",
  heroStats: [
    { target: 6, label: "Brasileiros" },
    { target: 3, label: "Libertadores" },
    { target: 3, label: "Mundiais" },
    { target: 22, label: "Campeonatos Paulistas" }
  ],
  timelineIntro: "Mais de nove décadas de conquistas, craques e noites inesquecíveis no Morumbi.",
  idolsIntro: "Os nomes que fizeram o Tricolor ser reconhecido em todos os continentes.",
  momentsIntro: "Decisões, heróis e capítulos eternos da história tricolor.",
  quote: "“Ser são-paulino é carregar três cores<br>e uma história que nunca termina.”",
  featuredLineup: 1992,
  // Fatos da linha do tempo conferidos em dez/2026 na Wikipédia (pt.wikipedia.org/wiki/São_Paulo_Futebol_Clube,
  // en.wikipedia.org/wiki/List_of_São_Paulo_FC_records_and_statistics e as páginas de cada final).
  timeline: [
    {
      year: "1930",
      title: "Fundação",
      text: "Em 25 de janeiro de 1930, aniversário da cidade, o clube nasceu da união da Associação Atlética das Palmeiras com jogadores e dirigentes do Paulistano, que tinha fechado seu departamento de futebol. No ano seguinte, com Friedenreich no ataque, ganhou o primeiro Paulista."
    },
    {
      year: "1935",
      title: "Refundação",
      text: "Em maio de 1935, dirigentes fundiram o clube com o Clube de Regatas Tietê e acabaram com o futebol. Um grupo de sócios reagiu, e o São Paulo foi refundado em dezembro do mesmo ano. O 16 de dezembro virou o Dia Tricolor."
    },
    {
      year: "1943",
      title: "A era Leônidas",
      text: "Contratado em 1942 na negociação mais cara do futebol brasileiro até então, Leônidas da Silva levou o São Paulo a cinco Campeonatos Paulistas na década: 1943, 1945, 1946, 1948 e 1949."
    },
    {
      year: "1960",
      title: "O Morumbi",
      text: "O Estádio Cícero Pompeu de Toledo foi parcialmente inaugurado em 2 de outubro de 1960, numa vitória por 1 a 0 sobre o Sporting, com gol de Peixinho. Até 1981, foi o maior estádio particular do mundo."
    },
    {
      year: "1977",
      title: "Primeiro Brasileiro",
      text: "Na final, em março de 1978, o São Paulo empatou sem gols com o Atlético Mineiro no Mineirão e venceu nos pênaltis, por 3 a 2. Foi a primeira vez que o Brasileiro se decidiu nos pênaltis."
    },
    {
      year: "1986",
      title: "O bi dos Menudos",
      text: "Com Careca, Müller e Silas, o time empatou por 3 a 3 com o Guarani em Campinas, com gol de Careca no último minuto da prorrogação, e ganhou o segundo Brasileiro nos pênaltis, por 4 a 3."
    },
    {
      year: "1991",
      title: "O tri com Telê",
      text: "Mário Tilico fez o gol do 1 a 0 sobre o Bragantino no Morumbi, e o 0 a 0 na volta deu ao São Paulo o terceiro Brasileiro, o primeiro com Telê Santana."
    },
    {
      year: "1992",
      title: "Campeão do mundo",
      text: "Depois de ganhar a primeira Libertadores nos pênaltis contra o Newell's Old Boys, no Morumbi, o time de Telê venceu o Barcelona de Cruyff por 2 a 1 em Tóquio, com dois gols de Raí."
    },
    {
      year: "1993",
      title: "Bicampeão",
      text: "O São Paulo repetiu a dose: goleou a Universidad Católica por 5 a 1 no primeiro jogo da final da Libertadores e, em Tóquio, venceu o Milan por 3 a 2, com gol de Müller aos 42 minutos do segundo tempo."
    },
    {
      year: "2005",
      title: "Tri da América e do mundo",
      text: "Com Rogério Ceni de capitão, o São Paulo venceu o Athletico Paranaense por 4 a 0 no Morumbi na final da Libertadores. Em dezembro, bateu o Liverpool por 1 a 0 em Yokohama, com gol de Mineiro, e ganhou o Mundial de Clubes da FIFA."
    },
    {
      year: "2008",
      title: "O tri de Muricy",
      text: "Com Muricy Ramalho, o São Paulo ganhou os Brasileiros de 2006, 2007 e 2008, o único tricampeonato seguido da era dos pontos corridos."
    },
    {
      year: "2012",
      title: "Copa Sul-Americana",
      text: "O São Paulo vencia o Tigre, da Argentina, por 2 a 0 no Morumbi, com gols de Lucas e Osvaldo, quando a partida foi encerrada no intervalo porque os argentinos não voltaram a campo. O título ficou com o Tricolor."
    },
    {
      year: "2023",
      title: "Enfim, a Copa do Brasil",
      text: "Calleri fez o gol da vitória por 1 a 0 sobre o Flamengo no Maracanã, e o 1 a 1 no Morumbi deu ao São Paulo a primeira Copa do Brasil, com Dorival Júnior no comando."
    },
    {
      year: "2024",
      title: "Campeão de tudo",
      text: "Ao vencer o Palmeiras nos pênaltis no Mineirão e ganhar a Supercopa do Brasil, o São Paulo se tornou o único clube brasileiro a ter conquistado todos os títulos hoje em disputa."
    }
  ],
  // Títulos conferidos na Wikipédia (seção Honours de List_of_São_Paulo_FC_records_and_statistics).
  // Mundiais: 1992 e 1993 pela Copa Intercontinental, que a FIFA reconheceu como Mundial em 2017; 2005 pelo Mundial da FIFA.
  titles: [
    { count: 6, name: "Campeonato Brasileiro", years: "1977 · 1986 · 1991 · 2006 · 2007 · 2008" },
    { count: 3, name: "Copa Libertadores", years: "1992 · 1993 · 2005" },
    { count: 3, name: "Mundial de Clubes", years: "1992 · 1993 · 2005" },
    { count: 1, name: "Copa do Brasil", years: "2023" },
    { count: 1, name: "Supercopa do Brasil", years: "2024" },
    { count: 1, name: "Copa Sul-Americana", years: "2012" },
    { count: 2, name: "Recopa Sul-Americana", years: "1993 · 1994" },
    { count: 1, name: "Supercopa Libertadores", years: "1993" },
    { count: 22, name: "Campeonato Paulista", years: "1931 · 1943 · 1945 ... · 2000 · 2005 · 2021" }
  ],
  // Números dos ídolos (jogos e gols pelo São Paulo), conferidos em dez/2026:
  // - Rogério Ceni, Raí, Serginho Chulapa, Careca, Leônidas e Luís Fabiano: SPFCpedia, Enciclopédia 2021
  //   (volumes 2 e 3) e a lista de jogadores da Wikipédia, que usa os mesmos números.
  // - Kaká 155/51: Lance! (2022). Lugano 213/13: Lance! (jogos) e lista de jogadores da Wikipédia (gols).
  // - Leônidas fica sem número de camisa: não achei fonte para ele.
  idols: [
    {
      name: "Rogério Ceni",
      position: "Goleiro",
      period: "1990 – 2015",
      number: "01",
      games: 1237,
      goals: 131,
      highlight: "Recordista de jogos do clube e o goleiro com mais gols na história do futebol, foi o capitão dos títulos da Libertadores e do Mundial de 2005.",
      color: "#5a0b16",
      initials: "RC",
      badge: "M1TO",
      photo: "assets/img/sao-paulo/rogerio-ceni.webp",
      photoCredit: {
        author: "Ramthum",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Rog%C3%A9rio_Ceni_2008.jpg"
      }
    },
    {
      name: "Raí",
      position: "Meia",
      period: "1987 – 1993 · 1998 – 2000",
      number: "10",
      games: 395,
      goals: 128,
      highlight: "Capitão do time em Tóquio, fez os dois gols da vitória por 2 a 1 sobre o Barcelona no Mundial de 1992, meses depois de converter o pênalti da final da Libertadores.",
      color: "#24101a",
      initials: "RA",
      badge: "Capitão em 1992",
      photo: "assets/img/sao-paulo/rai.webp",
      photoCredit: {
        author: "Elza Fiúza/ABr",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Rai_em_2009_cropped_2.jpg"
      }
    },
    {
      name: "Serginho Chulapa",
      position: "Centroavante",
      period: "1973 – 1982",
      number: "09",
      games: 399,
      goals: 242,
      highlight: "Maior artilheiro da história do clube, fez dois gols no 3 a 0 sobre o Operário que encaminhou a classificação para a final do Brasileiro de 1977.",
      color: "#3a1019",
      initials: "SC",
      badge: "Maior artilheiro"
    },
    {
      name: "Careca",
      position: "Centroavante",
      period: "1983 – 1987",
      number: "09",
      games: 191,
      goals: 115,
      highlight: "Fez o gol de empate contra o Guarani no último minuto da prorrogação da final do Brasileiro de 1986, e o São Paulo foi campeão nos pênaltis.",
      color: "#1f1720",
      initials: "CA",
      badge: "Herói de 1986",
      photo: "assets/img/sao-paulo/careca.webp",
      photoCredit: {
        author: "Valter Campanato/ABr",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Antonio_de_Oliveira_Filho_(Careca)_01.jpg"
      }
    },
    {
      name: "Leônidas da Silva",
      position: "Atacante",
      period: "1942 – 1950",
      number: "",
      games: 211,
      goals: 144,
      highlight: "Contratado em 1942 na negociação mais cara do futebol brasileiro até então, ganhou cinco Campeonatos Paulistas pelo clube.",
      color: "#2a0d15",
      initials: "LS",
      badge: "Diamante Negro",
      photo: "assets/img/sao-paulo/leonidas.webp",
      photoCredit: {
        author: "Sport Ilustrado",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Sastre_e_Le%C3%B4nidas_(1943).jpg"
      }
    },
    {
      name: "Kaká",
      position: "Meia-atacante",
      period: "2001 – 2003 · 2014",
      number: "08",
      games: 155,
      goals: 51,
      highlight: "Revelado pelo clube, foi vendido ao Milan em 2003 e ganhou a Bola de Ouro em 2007. Voltou ao São Paulo em 2014.",
      color: "#26131a",
      initials: "KK",
      badge: "Bola de Ouro",
      photo: "assets/img/sao-paulo/kaka.webp",
      photoCredit: {
        author: "Filipe Fortes",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Kak%C3%A1.jpg"
      }
    },
    {
      name: "Luís Fabiano",
      position: "Centroavante",
      period: "2001 – 2004 · 2011 – 2015",
      number: "09",
      games: 352,
      goals: 212,
      highlight: "Terceiro maior artilheiro da história do clube e o maior do século XXI, é também quem mais fez gols pelo São Paulo no Brasileirão: 108.",
      color: "#3a1019",
      initials: "LF",
      badge: "Fabuloso",
      photo: "assets/img/sao-paulo/luis-fabiano.webp",
      photoCredit: {
        author: "Oberlandi",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:JSP_0799_(cropped).JPG"
      }
    },
    {
      name: "Lugano",
      position: "Zagueiro",
      period: "2003 – 2006 · 2016 – 2017",
      number: "05",
      games: 213,
      goals: 13,
      highlight: "Titular da zaga nas finais da Libertadores e do Mundial de 2005, voltou ao clube em 2016 para encerrar a carreira.",
      color: "#211019",
      initials: "DL",
      badge: "Xerife",
      photo: "assets/img/sao-paulo/lugano.webp",
      photoCredit: {
        author: "Ailura",
        license: "CC BY-SA 3.0 at",
        url: "https://commons.wikimedia.org/wiki/File:U02_Diego_Lugano_7557.jpg"
      }
    }
  ],
  // Fotos do Wikimedia Commons (licenças livres), baixadas em dez/2026 para assets/img/sao-paulo/.
  carousel: [
    {
      img: "assets/img/sao-paulo/morumbi-2018.webp",
      year: "1992",
      title: "Mundial de Tóquio",
      caption: "Raí comanda o São Paulo na vitória sobre o Barcelona e na conquista do primeiro Mundial.",
      alt: "O Morumbi iluminado antes de um jogo do São Paulo, em 2018",
      credit: {
        author: "Horcoff",
        license: "CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi,_2018.jpg"
      }
    },
    {
      img: "assets/img/sao-paulo/morumbi-aereo-2022.webp",
      year: "1993",
      title: "Bicampeão mundial",
      caption: "O Tricolor supera o Milan e confirma sua força no cenário internacional.",
      alt: "Vista aérea do Morumbi, em 2022",
      credit: {
        author: "Arne Müseler",
        license: "CC BY-SA 3.0 de",
        url: "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi.jpg"
      }
    },
    {
      img: "assets/img/sao-paulo/libertadores-2005.webp",
      year: "2005",
      title: "A geração de ouro",
      caption: "Rogério Ceni ergue a taça da Libertadores e prepara o time para mais uma glória mundial.",
      alt: "A torcida no Morumbi e o placar de São Paulo 4 x 0 Atlético-PR, na final da Libertadores de 2005",
      credit: {
        author: "Indech",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Sao_paulo_e_atletico_paranaense_-_copa_libertadores_de_2005_-_01.jpg"
      }
    },
    {
      img: "assets/img/sao-paulo/bandeira-independente.webp",
      year: "2023",
      title: "Copa do Brasil",
      caption: "O São Paulo conquista uma taça inédita e celebra com a torcida no Morumbi.",
      alt: "Bandeirão da torcida Independente no Morumbi, em 2014",
      credit: {
        author: "Hendless",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Bandeira_independente_Morumbi.jpg"
      }
    }
  ],
  lineups: {
    1977: {
      title: "Campeão Brasileiro 1977",
      coach: "Técnico: Rubens Minelli",
      formation: "4-4-2",
      context: "Final: Atlético Mineiro 0 x 0 São Paulo, no Mineirão, em 5 de março de 1978, diante de 102.974 pessoas. O São Paulo venceu nos pênaltis por 3 a 2.",
      rows: [
        ["Waldir Peres"],
        ["Getúlio", "Tecão", "Bezerra", "Antenor"],
        ["Chicão", "Teodoro", "Darío Pereyra", "Zé Sérgio"],
        ["Mirandinha", "Viana"]
      ],
      subs: ["Peres", "Neca"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1977" }
    },
    1986: {
      title: "Campeão Brasileiro 1986",
      coach: "Técnico: Pepe",
      formation: "4-3-3",
      context: "Segundo jogo da final: Guarani 3 x 3 São Paulo, no Brinco de Ouro, em Campinas, em 25 de fevereiro de 1987. Careca empatou aos 119 minutos, e o São Paulo venceu nos pênaltis por 4 a 3.",
      rows: [
        ["Gilmar"],
        ["Fonseca", "Wagner Basílio", "Darío Pereyra", "Nelsinho"],
        ["Bernardo", "Silas", "Pita"],
        ["Müller", "Careca", "Sídnei"]
      ],
      subs: ["Manu", "Rômulo"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1986" }
    },
    1991: {
      title: "Campeão Brasileiro 1991",
      coach: "Técnico: Telê Santana",
      formation: "4-3-3",
      context: "Primeiro jogo da final: São Paulo 1 x 0 Bragantino, no Morumbi, em 5 de junho de 1991, com gol de Mário Tilico. O 0 a 0 da volta, em Bragança Paulista, confirmou o título.",
      rows: [
        ["Zetti"],
        ["Cafu", "Antônio Carlos", "Ricardo Rocha", "Leonardo"],
        ["Ronaldão", "Bernardo", "Raí"],
        ["Müller", "Macedo", "Elivélton"]
      ],
      subs: ["Mário Tilico"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1991" }
    },
    1992: {
      title: "Campeão Mundial 1992",
      coach: "Técnico: Telê Santana",
      formation: "4-3-3",
      context: "Final da Copa Intercontinental: São Paulo 2 x 1 Barcelona, no Estádio Nacional de Tóquio, em dezembro de 1992. Stoichkov abriu o placar, e Raí virou com dois gols.",
      rows: [
        ["Zetti"],
        ["Vítor", "Adílson", "Ronaldão", "Ronaldo Luiz"],
        ["Pintado", "Toninho Cerezo", "Raí"],
        ["Cafu", "Palhinha", "Müller"]
      ],
      subs: ["Dinho"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/1992_Intercontinental_Cup" }
    },
    1993: {
      title: "Campeão Mundial 1993",
      coach: "Técnico: Telê Santana",
      formation: "4-2-2-2",
      context: "Final da Copa Intercontinental: São Paulo 3 x 2 Milan, no Estádio Nacional de Tóquio, em 12 de dezembro de 1993, com gols de Palhinha, Toninho Cerezo e Müller.",
      rows: [
        ["Zetti"],
        ["Cafu", "Válber", "Ronaldão", "André Luiz"],
        ["Doriva", "Dinho"],
        ["Toninho Cerezo", "Leonardo"],
        ["Müller", "Palhinha"]
      ],
      subs: ["Juninho Paulista"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/1993_Intercontinental_Cup" }
    },
    2005: {
      title: "Campeão Mundial 2005",
      coach: "Técnico: Paulo Autuori",
      formation: "3-5-2",
      context: "Final do Mundial de Clubes da FIFA: São Paulo 1 x 0 Liverpool, no Estádio Internacional de Yokohama, em 18 de dezembro de 2005, com gol de Mineiro.",
      rows: [
        ["Rogério Ceni"],
        ["Fabão", "Lugano", "Edcarlos"],
        ["Cicinho", "Mineiro", "Josué", "Júnior"],
        ["Danilo"],
        ["Aloísio", "Amoroso"]
      ],
      subs: ["Grafite"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2005_FIFA_Club_World_Championship_final" }
    },
    2012: {
      title: "Campeão da Sul-Americana 2012",
      coach: "Técnico: Ney Franco",
      formation: "4-3-3",
      context: "Segundo jogo da final: São Paulo 2 x 0 Tigre, no Morumbi, em 12 de dezembro de 2012, com gols de Lucas e Osvaldo. A partida foi encerrada no intervalo.",
      rows: [
        ["Rogério Ceni"],
        ["Paulo Miranda", "Rafael Toloi", "Rhodolfo", "Cortez"],
        ["Wellington", "Denílson", "Jádson"],
        ["Lucas", "Willian José", "Osvaldo"]
      ],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2012_Copa_Sudamericana_finals" }
    },
    2023: {
      title: "Campeão da Copa do Brasil 2023",
      coach: "Técnico: Dorival Júnior",
      formation: "4-3-3",
      context: "Segundo jogo da final: São Paulo 1 x 1 Flamengo, no Morumbi, em 24 de setembro de 2023, com gol de Rodrigo Nestor. Na ida, Calleri tinha feito o 1 a 0 no Maracanã.",
      rows: [
        ["Rafael"],
        ["Rafinha", "Arboleda", "Beraldo", "Caio Paulista"],
        ["Pablo Maia", "Alisson", "Rodrigo Nestor"],
        ["Lucas Moura", "Calleri", "Wellington Rato"]
      ],
      subs: ["Diego Costa", "Welington", "Gabriel Neves", "Michel Araújo", "Luciano"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2023_Copa_do_Brasil_finals" }
    },
    2024: {
      title: "Campeão da Supercopa do Brasil 2024",
      coach: "Técnico: Thiago Carpini",
      formation: "4-4-2",
      context: "Final: Palmeiras 0 x 0 São Paulo, no Mineirão, em 4 de fevereiro de 2024. O São Paulo venceu nos pênaltis por 4 a 2.",
      rows: [
        ["Rafael"],
        ["Rafinha", "Arboleda", "Diego Costa", "Welington"],
        ["Wellington Rato", "Pablo Maia", "Alisson", "Nikão"],
        ["Luciano", "Calleri"]
      ],
      subs: ["Michel Araújo", "João Moreira", "Galoppo", "Erick", "Ferreira"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2024_Supercopa_do_Brasil" }
    }
  },
  // Rankings da SPFCpedia, Enciclopédia 2021 (volumes 2 e 3), com o período de cada jogador pela Wikipédia.
  // Desde 2021, nenhum jogador em atividade chegou perto do top 10 (Calleri e Luciano têm pouco mais de 100 gols).
  // Não há ranking publicado e confiável de assistências nem de pênaltis defendidos do São Paulo.
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Serginho Chulapa", value: 242, detail: "1973–1982" },
        { name: "Gino Orlando", value: 233, detail: "1953–1962" },
        { name: "Luís Fabiano", value: 212, detail: "2001–2015" },
        { name: "Teixeirinha", value: 188, detail: "1939–1956" },
        { name: "França", value: 182, detail: "1996–2002" },
        { name: "Luizinho", value: 176, detail: "1930–1947" },
        { name: "Müller", value: 160, detail: "1984–1996" },
        { name: "Leônidas da Silva", value: 144, detail: "1942–1950" },
        { name: "Maurinho", value: 136, detail: "1952–1959" },
        { name: "Rogério Ceni", value: 131, detail: "1990–2015" }
      ],
      source: { name: "SPFCpedia (Enciclopédia 2021)", url: "https://spfcpedia.com.br/enciclopedia/2021/Enciclopedia2021_03.pdf" }
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Partidas disputadas pelo São Paulo",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Rogério Ceni", value: 1237, detail: "1990–2015" },
        { name: "Waldir Peres", value: 617, detail: "1973–1984" },
        { name: "De Sordi", value: 544, detail: "1952–1965" },
        { name: "Roberto Dias", value: 527, detail: "1960–1973" },
        { name: "Teixeirinha", value: 525, detail: "1939–1956" },
        { name: "José Poy", value: 525, detail: "1949–1962" },
        { name: "Nelsinho", value: 512, detail: "1979–1992" },
        { name: "Terto", value: 500, detail: "1968–1977" },
        { name: "Mauro Ramos", value: 498, detail: "1948–1959" },
        { name: "Riberto", value: 481, detail: "1956–1964" }
      ],
      source: { name: "SPFCpedia (Enciclopédia 2021)", url: "https://spfcpedia.com.br/enciclopedia/2021/Enciclopedia2021_02.pdf" }
    }
  }
};
