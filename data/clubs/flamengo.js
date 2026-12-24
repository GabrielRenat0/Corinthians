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
  subtitle: "A história do Rubro-Negro,<br>campeão do mundo e tetracampeão da América.",
  // Brasileiros pela contagem da CBF (sem 1987). O clube conta 10, com a Copa União.
  heroStats: [
    { target: 9, label: "Brasileiros" },
    { target: 4, label: "Libertadores" },
    { target: 5, label: "Copas do Brasil" },
    { target: 40, label: "Campeonatos Cariocas" }
  ],
  timelineIntro: "Do remo ao futebol, uma história de títulos, ídolos e uma das maiores torcidas do mundo.",
  idolsIntro: "Os craques que transformaram o vermelho e preto em uma paixão nacional.",
  momentsIntro: "Jogos, finais e gerações que fizeram o Maracanã virar templo rubro-negro.",
  quote: "“Ser Flamengo é uma paixão<br>que não cabe em uma só vida.”",
  featuredLineup: 1981,
  // Fatos da linha do tempo conferidos em dez/2026 na Wikipédia (pt.wikipedia.org/wiki/Clube_de_Regatas_do_Flamengo
  // e as páginas das finais), nas súmulas e na lista de títulos do Fla Estatística (flaestatistica.com.br)
  // e na página da temporada 2026 (en.wikipedia.org/wiki/2026_CR_Flamengo_season).
  timeline: [
    {
      year: "1895",
      title: "Fundação",
      text: "Em novembro de 1895, um grupo de remadores reunido num casarão da Praia do Flamengo, no Rio de Janeiro, fundou o clube para disputar regatas. O futebol só chegaria 16 anos depois."
    },
    {
      year: "1911",
      title: "Chega o futebol",
      text: "Jogadores que deixaram o Fluminense depois de uma briga interna levaram o futebol ao clube, e o departamento foi criado em novembro de 1911. O primeiro título carioca veio em 1914."
    },
    {
      year: "1944",
      title: "O primeiro tri",
      text: "Com Zizinho e o artilheiro Pirillo, o Flamengo ganhou o Campeonato Carioca em 1942, 1943 e 1944, seu primeiro tricampeonato estadual."
    },
    {
      year: "1955",
      title: "O tri de Dida",
      text: "O Flamengo voltou a ser tricampeão carioca entre 1953 e 1955. Na final de 1955, jogada em abril de 1956, Dida fez os quatro gols da vitória por 4 a 1 sobre o America."
    },
    {
      year: "1980",
      title: "Primeiro Brasileiro",
      text: "Na final, o Flamengo venceu o Atlético Mineiro por 3 a 2 no Maracanã, com dois gols de Nunes e um de Zico, diante de mais de 154 mil pessoas, e ganhou o Campeonato Brasileiro pela primeira vez."
    },
    {
      year: "1981",
      title: "Campeão do mundo",
      text: "Zico marcou os dois gols do 2 a 0 sobre o Cobreloa no jogo-desempate, em Montevidéu, e deu ao clube a primeira Libertadores. Três semanas depois, em Tóquio, o time venceu o Liverpool por 3 a 0 e ganhou o Mundial Interclubes."
    },
    {
      year: "1983",
      title: "Tricampeão brasileiro",
      text: "O Flamengo ganhou também os Brasileiros de 1982 e de 1983: três títulos nacionais em quatro anos com a geração de Zico, Júnior, Leandro, Andrade e Adílio."
    },
    {
      year: "1987",
      title: "A Copa União",
      text: "Com Zico, Bebeto, Renato Gaúcho e Leandro, o Flamengo venceu o Módulo Verde da Copa União, organizado pelos grandes clubes, ao bater o Internacional por 1 a 0 na final. A CBF e a Justiça reconhecem o Sport como campeão brasileiro de 1987."
    },
    {
      year: "1992",
      title: "O Brasileiro de Júnior",
      text: "Aos 38 anos, o capitão Júnior marcou nos dois jogos da final contra o Botafogo, vencida por 3 a 0 e empatada por 2 a 2, e o Flamengo voltou a ser campeão brasileiro."
    },
    {
      year: "2009",
      title: "A volta ao topo",
      text: "Com Adriano, um dos artilheiros do campeonato com 19 gols, e Petkovic, o Flamengo venceu o Grêmio por 2 a 1 no Maracanã, na última rodada, e ganhou o Brasileiro depois de 17 anos."
    },
    {
      year: "2019",
      title: "O ano de Jorge Jesus",
      text: "Perdendo para o River Plate até os 44 minutos do segundo tempo, o Flamengo virou a final da Libertadores em Lima com dois gols de Gabigol. No dia seguinte, garantiu também o título brasileiro."
    },
    {
      year: "2022",
      title: "Tricampeão da América",
      text: "Gabigol fez o gol do 1 a 0 sobre o Athletico Paranaense na final, em Guayaquil, e deu ao clube a terceira Libertadores. No mesmo ano, o Flamengo ganhou a Copa do Brasil."
    },
    {
      year: "2025",
      title: "Tetracampeão da América",
      text: "Com o ex-lateral Filipe Luís como técnico, o Flamengo venceu o Palmeiras por 1 a 0 em Lima, com gol de cabeça de Danilo, e chegou à quarta Libertadores. Também ganhou o Brasileirão e, no Catar, perdeu nos pênaltis a final da Copa Intercontinental para o PSG."
    },
    {
      year: "2026",
      title: "Bicampeão brasileiro",
      text: "Com Leonardo Jardim no comando, o Flamengo garantiu o Brasileirão com um empate por 1 a 1 com o Palmeiras, em São Paulo, a duas rodadas do fim, e terminou com 82 pontos. Antes, tinha ganhado o Carioca pela terceira vez seguida."
    }
  ],
  // Títulos e anos conferidos na lista do Fla Estatística (flaestatistica.com.br/titulos) e na Wikipédia.
  // O Campeonato Brasileiro segue a CBF; a Copa União de 1987 aparece à parte.
  titles: [
    {
      count: 9,
      name: "Campeonato Brasileiro",
      years: "1980 · 1982 · 1983 · 1992 · 2009 · 2019 · 2020 · 2025 · 2026"
    },
    { count: 4, name: "Copa Libertadores", years: "1981 · 2019 · 2022 · 2025" },
    { count: 1, name: "Mundial Interclubes", years: "1981" },
    { count: 5, name: "Copa do Brasil", years: "1990 · 2006 · 2013 · 2022 · 2024" },
    { count: 3, name: "Supercopa do Brasil", years: "2020 · 2021 · 2025" },
    { count: 1, name: "Recopa Sul-Americana", years: "2020" },
    { count: 1, name: "Copa Mercosul", years: "1999" },
    { count: 1, name: "Copa União (Módulo Verde)", years: "1987" },
    { count: 40, name: "Campeonato Carioca", years: "1914 · 1915 · 1920 ... · 2024 · 2025 · 2026" }
  ],
  // Números dos ídolos (jogos e gols pelo Flamengo): fichas do Fla Estatística, conferidas em dez/2026
  // (flaestatistica.com.br/jogadores/...). O último jogo de Zico, em 06/02/1990, foi a partida de despedida.
  // Dida fica sem número de camisa: não achei fonte para ele.
  idols: [
    {
      name: "Zico",
      position: "Meia",
      period: "1971 – 1983 · 1985 – 1989",
      number: "10",
      games: 731,
      goals: 508,
      highlight: "Maior artilheiro da história do clube, fez os dois gols da final da Libertadores de 1981 contra o Cobreloa e foi campeão mundial em Tóquio semanas depois.",
      color: "#8c1019",
      initials: "ZI",
      badge: "Galinho de Quintino",
      photo: "assets/img/flamengo/zico.webp",
      photoCredit: {
        author: "El Gráfico",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Zico_flamengo_elgrafico.jpg"
      }
    },
    {
      name: "Júnior",
      position: "Lateral e meia",
      period: "1974 – 1984 · 1989 – 1993",
      number: "05",
      games: 874,
      goals: 75,
      highlight: "Recordista de jogos pelo clube, foi campeão mundial como lateral em 1981 e, já como meia, capitão do título brasileiro de 1992, aos 38 anos.",
      color: "#53131a",
      initials: "JU",
      badge: "Recordista de jogos",
      photo: "assets/img/flamengo/junior.webp",
      photoCredit: {
        author: "El Gráfico",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Leovegildo_lins_da_gama_j%C3%BAnior.JPG"
      }
    },
    {
      name: "Dida",
      position: "Atacante",
      period: "1954 – 1963",
      number: "",
      games: 358,
      goals: 254,
      highlight: "Segundo maior artilheiro da história do clube, fez os quatro gols da vitória por 4 a 1 sobre o America que deu ao Flamengo o tricampeonato carioca de 1955.",
      color: "#6a1018",
      initials: "DI",
      badge: "2º maior artilheiro",
      photo: "assets/img/flamengo/dida.webp",
      photoCredit: {
        author: "Arquivo Nacional (Correio da Manhã)",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Dida,_1961.tif"
      }
    },
    {
      name: "Petkovic",
      position: "Meia",
      period: "2000 – 2002 · 2009 – 2011",
      number: "10",
      games: 198,
      goals: 57,
      highlight: "Fez de falta, no fim do jogo, o gol do 3 a 1 sobre o Vasco que deu ao clube o tricampeonato carioca de 2001. Voltou em 2009 e foi campeão brasileiro.",
      color: "#4b151b",
      initials: "PE",
      badge: "Maestro sérvio",
      photo: "assets/img/flamengo/petkovic.webp",
      photoCredit: {
        author: "Marcello Casal Jr/ABr",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Petkovic_Ordem_do_Rio_Branco_Cropped.png"
      }
    },
    {
      name: "Adriano",
      position: "Centroavante",
      period: "2000 – 2001 · 2009 – 2010",
      number: "10",
      games: 94,
      goals: 46,
      highlight: "Voltou ao clube em 2009 e foi um dos artilheiros do Brasileirão daquele ano, com 19 gols, no título decidido na última rodada.",
      color: "#76131a",
      initials: "AD",
      badge: "Imperador",
      photo: "assets/img/flamengo/adriano.webp",
      photoCredit: {
        author: "Alex Carvalho",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Adriano_Leite_Ribeiro_(cropped).jpg"
      }
    },
    {
      name: "Gabigol",
      position: "Centroavante",
      period: "2019 – 2024",
      number: "09",
      games: 308,
      goals: 161,
      highlight: "Fez os dois gols da virada sobre o River Plate na final da Libertadores de 2019 e o gol do título de 2022, contra o Athletico Paranaense.",
      color: "#71131b",
      initials: "GB",
      badge: "Herói de 2019",
      photo: "assets/img/flamengo/gabigol.webp",
      photoCredit: {
        author: "Arthur Miranda",
        license: "CC0",
        url: "https://commons.wikimedia.org/wiki/File:Gabriel_Barbosa_2022.jpg"
      }
    },
    {
      name: "Arrascaeta",
      position: "Meia",
      period: "2019 – atual",
      number: "10",
      games: 399,
      goals: 108,
      highlight: "Titular nas finais das Libertadores de 2019, 2022 e 2025, armou o gol de empate contra o River Plate e cobrou o escanteio do gol do título de 2025.",
      color: "#80121a",
      initials: "AR",
      badge: "Tricampeão da América",
      photo: "assets/img/flamengo/arrascaeta.webp",
      photoCredit: {
        author: "Ailura",
        license: "CC BY-SA 3.0 at",
        url: "https://commons.wikimedia.org/wiki/File:Giorgian_De_Arrascaeta_20171114_AUT_URU_4546_(cropped).jpg"
      }
    },
    {
      name: "Bruno Henrique",
      position: "Atacante",
      period: "2019 – atual",
      number: "27",
      games: 397,
      goals: 121,
      highlight: "Puxou o contra-ataque do gol de empate na final da Libertadores de 2019 e foi o capitão do time no título de 2025, em Lima.",
      color: "#5c1119",
      initials: "BH",
      badge: "Capitão em 2025",
      photo: "assets/img/flamengo/bruno-henrique.webp",
      photoCredit: {
        author: "Segue o Baile",
        license: "CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Bruno_Henrique.2019.jpg"
      }
    }
  ],
  // Fotos do Wikimedia Commons (licenças livres), baixadas em dez/2026 para assets/img/flamengo/.
  carousel: [
    {
      img: "assets/img/flamengo/libertadores-1981.webp",
      year: "1981",
      title: "O mundo é rubro-negro",
      caption: "Zico e sua geração vencem o Liverpool e conquistam o Mundial em Tóquio.",
      alt: "Adílio e Júnior erguem a taça da Libertadores de 1981 na volta olímpica em Montevidéu, ao lado de Zico, Leandro e Mozer",
      credit: {
        author: "El Gráfico",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Flamengo_v_cobreloa_1981_01.jpg"
      }
    },
    {
      img: "assets/img/flamengo/final-lima-2019.webp",
      year: "2019",
      title: "A noite de Lima",
      caption: "Dois gols de Gabigol viram a final e dão ao Flamengo sua segunda Libertadores.",
      alt: "Cerimônia de abertura da final da Libertadores de 2019, no Estádio Monumental de Lima",
      credit: {
        author: "Sigloestadio21",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Finallibertadores.jpg"
      }
    },
    {
      img: "assets/img/flamengo/hexa-2009.webp",
      year: "2019",
      title: "Campeão brasileiro",
      caption: "A torcida celebra uma campanha dominante e uma das equipes mais marcantes do século.",
      alt: "Torcedor fantasiado festeja o título brasileiro de 2009 no Maracanã",
      credit: {
        author: "Alex Carvalho",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:FLAMENGO_HEXA_(4171124542).jpg"
      }
    },
    {
      img: "assets/img/flamengo/maracana-2022.webp",
      year: "2022",
      title: "Tricampeão da América",
      caption: "Gabigol decide contra o Athletico-PR e o Flamengo levanta mais uma taça continental.",
      alt: "Maracanã lotado em jogo do Flamengo contra o Fortaleza, em junho de 2022",
      credit: {
        author: "Boaventuravinicius",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Maracan%C3%A3_Stadium_(June_2022).jpg"
      }
    }
  ],
  lineups: {
    1955: {
      title: "Tricampeão Carioca 1955",
      coach: "Técnico: Fleitas Solich",
      formation: "2-3-5 (escrita da época)",
      context: "Jogo decisivo do Carioca de 1955: Flamengo 4 x 1 America, no Maracanã, em 4 de abril de 1956, com os quatro gols de Dida.",
      rows: [
        ["Chamorro"],
        ["Tomires", "Pavão"],
        ["Servílio", "Dequinha", "Jordan"],
        ["Joel", "Duca", "Evaristo", "Dida", "Zagallo"]
      ],
      source: { name: "Fla Estatística", url: "https://flaestatistica.com.br/jogos/flamengo_america_04_04_1956" }
    },
    1980: {
      title: "Campeão Brasileiro 1980",
      coach: "Técnico: Cláudio Coutinho",
      formation: "4-3-3",
      context: "Segundo jogo da final: Flamengo 3 x 2 Atlético Mineiro, no Maracanã, em 1º de junho de 1980, com dois gols de Nunes e um de Zico, diante de 154.355 pessoas. Primeiro título brasileiro do clube.",
      rows: [
        ["Raul"],
        ["Toninho", "Manguito", "Marinho", "Júnior"],
        ["Carpegiani", "Andrade", "Zico"],
        ["Tita", "Nunes", "Júlio César"]
      ],
      subs: ["Carlos Alberto", "Adílio"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1980" }
    },
    1981: {
      title: "Campeão Mundial 1981",
      coach: "Técnico: Paulo César Carpegiani",
      formation: "4-3-3",
      context: "Final do Mundial Interclubes: Flamengo 3 x 0 Liverpool, no Estádio Nacional de Tóquio, em 13 de dezembro de 1981. Nunes fez dois gols e Adílio, um.",
      rows: [
        ["Raul"],
        ["Leandro", "Mozer", "Marinho", "Júnior"],
        ["Andrade", "Adílio", "Zico"],
        ["Tita", "Nunes", "Lico"]
      ],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/1981_Intercontinental_Cup" }
    },
    1987: {
      title: "Campeão da Copa União 1987",
      coach: "Técnico: Carlinhos",
      formation: "4-3-3",
      context: "Segundo jogo da final do Módulo Verde: Flamengo 1 x 0 Internacional, no Maracanã, em 13 de dezembro de 1987, com gol de Bebeto, diante de 91.034 pessoas.",
      rows: [
        ["Zé Carlos"],
        ["Jorginho", "Leandro", "Edinho", "Leonardo"],
        ["Andrade", "Aílton", "Zico"],
        ["Renato Gaúcho", "Bebeto", "Zinho"]
      ],
      subs: ["Flávio"],
      source: { name: "Fla Estatística", url: "https://flaestatistica.com.br/jogos/flamengo-internacional-13-12-1987" }
    },
    1992: {
      title: "Campeão Brasileiro 1992",
      coach: "Técnico: Carlinhos",
      formation: "4-3-3",
      context: "Primeiro jogo da final: Flamengo 3 x 0 Botafogo, no Maracanã, em 12 de julho de 1992, com gols de Júnior, Nélio e Gaúcho. O 2 a 2 do segundo jogo confirmou o título.",
      rows: [
        ["Gilmar"],
        ["Fabinho", "Júnior Baiano", "Wilson Gottardo", "Piá"],
        ["Uidemar", "Júnior", "Zinho"],
        ["Júlio César", "Gaúcho", "Nélio"]
      ],
      subs: ["Marcelinho", "Paulo Nunes"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1992" }
    },
    // A súmula não traz posições: o desenho em campo é uma aproximação.
    2009: {
      title: "Campeão Brasileiro 2009",
      coach: "Técnico: Andrade",
      formation: "4-4-2",
      context: "Última rodada: Flamengo 2 x 1 Grêmio, no Maracanã, em 6 de dezembro de 2009, com gols de David e Ronaldo Angelim, diante de 84.848 pessoas.",
      rows: [
        ["Bruno"],
        ["Léo Moura", "David", "Ronaldo Angelim", "Juan"],
        ["Airton", "Willians", "Toró", "Petkovic"],
        ["Zé Roberto", "Adriano"]
      ],
      subs: ["Everton", "Fierro", "Kléberson"],
      source: { name: "Fla Estatística", url: "https://flaestatistica.com.br/jogos/flamengo-gremio-06-12-2009" }
    },
    2019: {
      title: "Campeão da Libertadores 2019",
      coach: "Técnico: Jorge Jesus",
      formation: "4-2-3-1",
      context: "Final única: Flamengo 2 x 1 River Plate, no Estádio Monumental de Lima, em 23 de novembro de 2019. Perdendo desde os 14 minutos, o time virou com dois gols de Gabigol, aos 44 e aos 47 do segundo tempo.",
      rows: [
        ["Diego Alves"],
        ["Rafinha", "Rodrigo Caio", "Pablo Marí", "Filipe Luís"],
        ["Willian Arão", "Gerson"],
        ["Everton Ribeiro", "Arrascaeta", "Bruno Henrique"],
        ["Gabigol"]
      ],
      subs: ["Diego", "Vitinho", "Piris da Motta"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2019_Copa_Libertadores_final" }
    },
    2022: {
      title: "Campeão da Libertadores 2022",
      coach: "Técnico: Dorival Júnior",
      formation: "4-2-2-2",
      context: "Final única: Flamengo 1 x 0 Athletico Paranaense, no Estádio Monumental de Guayaquil, em 29 de outubro de 2022, com gol de Gabigol nos acréscimos do primeiro tempo.",
      rows: [
        ["Santos"],
        ["Rodinei", "David Luiz", "Léo Pereira", "Filipe Luís"],
        ["Thiago Maia", "João Gomes"],
        ["Everton Ribeiro", "Arrascaeta"],
        ["Gabigol", "Pedro"]
      ],
      subs: ["Ayrton Lucas", "Arturo Vidal", "Victor Hugo", "Everton"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2022_Copa_Libertadores_final" }
    },
    2025: {
      title: "Campeão da Libertadores 2025",
      coach: "Técnico: Filipe Luís",
      formation: "4-2-3-1",
      context: "Final única: Palmeiras 0 x 1 Flamengo, no Estádio Monumental de Lima, em 29 de novembro de 2025. Danilo fez o gol de cabeça, aos 22 minutos do segundo tempo, após escanteio de Arrascaeta.",
      rows: [
        ["Rossi"],
        ["Varela", "Danilo", "Léo Pereira", "Alex Sandro"],
        ["Pulgar", "Jorginho"],
        ["Carrascal", "Arrascaeta", "Samuel Lino"],
        ["Bruno Henrique"]
      ],
      subs: ["Everton", "Luiz Araújo", "Juninho"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2025_Copa_Libertadores_final" }
    },
    // A súmula não traz posições: o desenho em campo é uma aproximação.
    2026: {
      title: "Campeão Brasileiro 2026",
      coach: "Técnico: Leonardo Jardim",
      formation: "4-2-3-1",
      context: "Palmeiras 1 x 1 Flamengo, no estádio do Palmeiras, em São Paulo, em 21 de novembro de 2026, com gol de Samuel Lino. O empate garantiu o título a duas rodadas do fim.",
      rows: [
        ["Rossi"],
        ["Varela", "Danilo", "Léo Ortiz", "Alex Sandro"],
        ["Jorginho", "Lucas Paquetá"],
        ["Gonzalo Plata", "Arrascaeta", "Samuel Lino"],
        ["Pedro"]
      ],
      subs: ["Vitão", "Saúl", "Ayrton Lucas", "Bruno Henrique", "Carrascal"],
      source: { name: "Fla Estatística", url: "https://flaestatistica.com.br/jogos/flamengo_palmeiras_21_11_2026" }
    }
  },
  // Rankings do Fla Estatística (flaestatistica.com.br/jogadores), conferidos em dez/2026, com o período
  // do primeiro ao último jogo de cada um. Não há ranking publicado e confiável de assistências nem de
  // pênaltis defendidos do Flamengo.
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Zico", value: 508, detail: "1971–1990" },
        { name: "Dida", value: 254, detail: "1954–1963" },
        { name: "Henrique Frade", value: 213, detail: "1954–1963" },
        { name: "Pirillo", value: 208, detail: "1941–1947" },
        { name: "Romário", value: 204, detail: "1995–1999" },
        { name: "Pedro", value: 183, detail: "2020–atual" },
        { name: "Gabigol", value: 161, detail: "2019–2024" },
        { name: "Jarbas", value: 151, detail: "1933–1946" },
        { name: "Bebeto", value: 150, detail: "1983–1996" },
        { name: "Leônidas da Silva", value: 149, detail: "1936–1941" }
      ],
      source: { name: "Fla Estatística (dez/2026)", url: "https://flaestatistica.com.br/jogadores" }
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Partidas disputadas pelo Flamengo",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Júnior", value: 874, detail: "1974–1993" },
        { name: "Zico", value: 731, detail: "1971–1990" },
        { name: "Adílio", value: 616, detail: "1975–1990" },
        { name: "Jordan", value: 609, detail: "1952–1963" },
        { name: "Andrade", value: 570, detail: "1976–1990" },
        { name: "Cantarele", value: 557, detail: "1973–1990" },
        { name: "Léo Moura", value: 519, detail: "2005–2015" },
        { name: "Carlinhos", value: 514, detail: "1958–1969" },
        { name: "Liminha", value: 513, detail: "1968–1975" },
        { name: "Jadir", value: 498, detail: "1952–1962" }
      ],
      source: { name: "Fla Estatística (dez/2026)", url: "https://flaestatistica.com.br/jogadores" }
    }
  }
};
