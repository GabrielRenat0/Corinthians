/**
 * @fileoverview Conteúdo da página histórica do Cruzeiro Esporte Clube.
 * O formato de cada campo está documentado em data/clubs/index.js (ClubData).
 * Campos que aceitam HTML: subtitle e quote. Todos os outros são texto puro.
 */

/** @type {import('./index.js').ClubData} */
export default {
  name: "Cruzeiro Esporte Clube",
  shortName: "CEC",
  founded: "Desde 1921",
  crest: "https://crests.football-data.org/1771.png",
  theme: "club--cruzeiro",
  heroLines: ["Cruzeiro", "Esporte", "Clube"],
  subtitle: "A história da Raposa, bicampeã da América<br>e maior campeã da Copa do Brasil.",
  heroStats: [
    { target: 4, label: "Títulos Brasileiros" },
    { target: 2, label: "Libertadores" },
    { target: 6, label: "Copas do Brasil" },
    { target: 39, label: "Campeonatos Mineiros" }
  ],
  timelineIntro: "Mais de um século de glória, luta e paixão celeste.",
  idolsIntro: "Os que vestiram o azul e viraram religião.",
  momentsIntro: "Cenas que ficaram para sempre na memória da Nação Azul.",
  quote: '"Ser cruzeirense é carregar o <em>azul</em> na alma.<br>É acreditar na Raposa mesmo quando o céu escurece."',
  featuredLineup: 1976,
  // Fatos da linha do tempo conferidos em dez/2026 na Wikipédia (pt.wikipedia.org/wiki/Cruzeiro_Esporte_Clube),
  // Trivela (1966), Wikipédia (finais da Libertadores de 1976 e 1997, Copa do Brasil de 1993 e 2018),
  // Lance! (2003) e Gazeta Esportiva (Mineiro de 2026).
  timeline: [
    {
      year: "1921",
      title: "Fundação",
      text: "Em 2 de janeiro de 1921, desportistas da colônia italiana de Belo Horizonte fundaram a Società Sportiva Palestra Itália, com as cores verde, vermelho e branco. O clube nasceu do orgulho de uma comunidade e cresceu para se tornar um gigante de Minas."
    },
    {
      year: "1942",
      title: "Nasce o Cruzeiro",
      text: "Durante a Segunda Guerra, um decreto do governo Vargas proibiu nomes ligados aos países do Eixo. O Palestra Itália passou a se chamar Palestra Mineiro, depois Ypiranga e, em 7 de outubro de 1942, Cruzeiro Esporte Clube, em homenagem à constelação do Cruzeiro do Sul. O azul e branco substituíram as cores italianas."
    },
    {
      year: "1966",
      title: "Campeão Brasileiro",
      text: "Com Tostão, Dirceu Lopes e Piazza, o Cruzeiro goleou o Santos de Pelé por 6 a 2 no Mineirão e venceu também a volta, por 3 a 2, no Pacaembu. Foi o título da Taça Brasil, hoje reconhecido como o primeiro Campeonato Brasileiro do clube, no meio do pentacampeonato mineiro de 1965 a 1969."
    },
    {
      year: "1976",
      title: "Primeira Libertadores",
      text: "Depois de 4 a 1 no Mineirão e derrota por 2 a 1 em Buenos Aires, a final contra o River Plate foi para um jogo-desempate em Santiago. Joãozinho cobrou falta no fim e deu a vitória por 3 a 2. Palhinha foi o artilheiro da competição, com 13 gols."
    },
    {
      year: "1993",
      title: "A primeira Copa do Brasil",
      text: "Depois do 0 a 0 no Olímpico, o Cruzeiro venceu o Grêmio por 2 a 1 no Mineirão e ganhou sua primeira Copa do Brasil. Vieram depois os títulos de 1996, 2000, 2003, 2017 e 2018: seis no total, recorde da competição."
    },
    {
      year: "1997",
      title: "Bicampeão da América",
      text: "Depois do 0 a 0 em Lima, o Cruzeiro venceu o Sporting Cristal por 1 a 0 no Mineirão, com gol de Elivélton, e conquistou a segunda Libertadores. O técnico era Paulo Autuori, e o goleiro, Dida."
    },
    {
      year: "2003",
      title: "A Tríplice Coroa",
      text: "Com Vanderlei Luxemburgo no comando e Alex como camisa 10, o Cruzeiro ganhou o Mineiro, a Copa do Brasil e o Brasileirão no mesmo ano. No primeiro Brasileirão por pontos corridos, fez 100 pontos, com 31 vitórias e 102 gols."
    },
    {
      year: "2013",
      title: "Bicampeão Brasileiro",
      text: "O time de Marcelo Oliveira, com Fábio, Éverton Ribeiro e Ricardo Goulart, ganhou o Brasileirão de 2013 e repetiu o título em 2014, com duas rodadas de antecedência. Foram o terceiro e o quarto títulos brasileiros do clube."
    },
    {
      year: "2018",
      title: "Hexa da Copa do Brasil",
      text: "Campeão em 2017 nos pênaltis contra o Flamengo, o Cruzeiro venceu o Corinthians na final de 2018 e chegou à sexta Copa do Brasil. Foi o primeiro clube a ganhar o torneio dois anos seguidos."
    },
    {
      year: "2019",
      title: "O Rebaixamento",
      text: "Em meio a uma grave crise financeira, o Cruzeiro foi rebaixado para a Série B pela primeira vez em sua história, no fim do Brasileirão de 2019. Um momento de dor para a Nação Azul."
    },
    {
      year: "2021",
      title: "Ronaldo e a SAF",
      text: "Em dezembro de 2021, Ronaldo, que começou a carreira profissional no Cruzeiro, anunciou a compra de 90% da SAF do clube; o contrato foi assinado em abril de 2022. No mesmo ano, o Cruzeiro foi campeão da Série B e voltou à elite."
    },
    {
      year: "2024",
      title: "Nova dona da SAF",
      text: "Em abril de 2024, Ronaldo vendeu a SAF ao empresário Pedro Lourenço. No fim daquele ano, o Cruzeiro chegou à final da Copa Sul-Americana, perdida para o Racing."
    },
    {
      year: "2026",
      title: "Campeão mineiro outra vez",
      text: "Com gol de Kaio Jorge, o Cruzeiro venceu o Atlético por 1 a 0 na final do Mineiro, em 8 de março, e voltou a ganhar o estadual depois de sete anos. Foi o 39º título mineiro do clube, no ano em que a primeira Libertadores completou 50 anos."
    }
  ],
  titles: [
    { count: 4, name: "Campeonato Brasileiro", years: "1966 · 2003 · 2013 · 2014" },
    { count: 39, name: "Campeonato Mineiro", years: "1926 · 1928 · 1929 ... · 2018 · 2019 · 2026" },
    { count: 6, name: "Copa do Brasil", years: "1993 · 1996 · 2000 · 2003 · 2017 · 2018" },
    { count: 2, name: "Copa Libertadores", years: "1976 · 1997" },
    { count: 2, name: "Supercopa Libertadores", years: "1991 · 1992" },
    { count: 1, name: "Recopa Sul-Americana", years: "1998" }
  ],
  // Números dos ídolos (jogos e gols pelo Cruzeiro), conferidos em dez/2026:
  // - Jogos de Fábio, Dirceu Lopes e Piazza: ranking do clube publicado pelo Lance! (ago/2026)
  // - Tostão 383 jogos/245 gols, Dirceu Lopes 228 gols e Marcelo Ramos 365 jogos/163 gols: Estado de Minas (dez/2020)
  // - Fábio: 34 pênaltis defendidos (NETFLU, jan/2022); Ronaldo: 47 jogos e 44 gols (Goal, abr/2020)
  // - Piazza 40 gols e Sorín 126 jogos/18 gols: Lancepédia do Lance! (2026)
  // - Alex: 123 jogos e 63 gols (Wikipédia em inglês; outras fontes falam em 118 a 121 jogos e 64 gols)
  idols: [
    {
      name: "Tostão",
      position: "Atacante",
      period: "1963 – 1972",
      number: "9",
      games: 383,
      goals: 245,
      highlight: "Maior artilheiro da história do clube, foi campeão da Taça Brasil de 1966 e pentacampeão mineiro de 1965 a 1969.",
      color: "#003DA5",
      accent: "#FFFFFF",
      initials: "TO",
      badge: "Maior artilheiro do clube",
      photo: "assets/img/cruzeiro/tostao.webp",
      photoCredit: {
        author: "Panini",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Tost%C3%A3o_(Eduardo_Gon%C3%A7alves_de_Andrade,_1970).jpg"
      }
    },
    {
      name: "Dirceu Lopes",
      position: "Meia",
      period: "1963 – 1977 · 1979",
      number: "10",
      games: 605,
      goals: 228,
      highlight: "Fez três gols nos 6 a 2 sobre o Santos na final da Taça Brasil de 1966 e é o segundo maior artilheiro do clube.",
      color: "#002080",
      accent: "#FFFFFF",
      initials: "DL",
      badge: "Herói da Taça Brasil 1966",
      photo: "assets/img/cruzeiro/dirceu-lopes.webp",
      photoCredit: {
        author: "Panini",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Dirceu_Lopes_M%C3%A9xico_70.png"
      }
    },
    {
      name: "Fábio",
      position: "Goleiro",
      period: "2000 · 2005 – 2021",
      number: "1",
      games: 976,
      goals: 0,
      secondaryStat: { value: 34, label: "pênaltis def." },
      highlight: "Recordista de jogos pelo clube, ganhou os Brasileirões de 2013 e 2014 e as Copas do Brasil de 2017 e 2018.",
      color: "#001560",
      accent: "#FFFFFF",
      initials: "FA",
      badge: "Recordista de jogos",
      photo: "assets/img/cruzeiro/fabio.webp",
      photoCredit: {
        author: "Danielcuei",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:F%C3%A1bio_Deivson_Lopes_Maciel_of_Cruzeiro_EC_(cropped).jpg"
      }
    },
    {
      name: "Ronaldo Fenômeno",
      position: "Centroavante",
      period: "1993 – 1994",
      number: "9",
      games: 47,
      goals: 44,
      highlight: "Estreou como profissional no Cruzeiro aos 16 anos e foi vendido ao PSV em 1994. Em 2021, anunciou a compra da SAF do clube.",
      color: "#1a2a5e",
      accent: "#FFFFFF",
      initials: "R9",
      badge: "O Fenômeno",
      photo: "assets/img/cruzeiro/ronaldo.webp",
      photoCredit: {
        author: "Milly barzellai",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Ronaldo_2002_cropped.jpg"
      }
    },
    {
      name: "Alex",
      position: "Meia",
      period: "2001 – 2004",
      number: "10",
      games: 123,
      goals: 63,
      highlight: "Camisa 10 da Tríplice Coroa de 2003: Mineiro, Copa do Brasil e Brasileirão no mesmo ano.",
      color: "#0a1a4a",
      accent: "#FFFFFF",
      initials: "AL",
      badge: "Maestro da Tríplice Coroa",
      photo: "assets/img/cruzeiro/alex.webp",
      photoCredit: {
        author: "Serkan Yakın/antu.com",
        license: "CC0",
        url: "https://commons.wikimedia.org/wiki/File:Alexsandro_de_Souza.jpg"
      }
    },
    {
      name: "Piazza",
      position: "Volante / Zagueiro",
      period: "1964 – 1977",
      number: "5",
      games: 560,
      goals: 40,
      highlight: "Capitão na Taça Brasil de 1966 e na Libertadores de 1976, ganhou dez Campeonatos Mineiros pelo clube.",
      color: "#0d2b6b",
      accent: "#FFFFFF",
      initials: "PI",
      badge: "Campeão do Mundo 1970",
      photo: "assets/img/cruzeiro/piazza.webp",
      photoCredit: {
        author: "Autor desconhecido",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Wilson_Piazza.jpg"
      }
    },
    {
      name: "Sorín",
      position: "Lateral-esquerdo",
      period: "2000 – 2002 · 2004 · 2008 – 2009",
      number: "6",
      games: 126,
      goals: 18,
      highlight: "Argentino, foi campeão da Copa do Brasil de 2000 e de duas Copas Sul-Minas em três passagens pelo clube.",
      color: "#152d6e",
      accent: "#FFFFFF",
      initials: "SO",
      badge: "Ídolo argentino"
    },
    {
      name: "Marcelo Ramos",
      position: "Centroavante",
      period: "1995 – 2003",
      number: "9",
      games: 365,
      goals: 163,
      highlight: "Sexto maior artilheiro do clube, ganhou 14 títulos, entre eles a Libertadores de 1997 e o Brasileirão de 2003.",
      color: "#0c2060",
      accent: "#FFFFFF",
      initials: "MR",
      badge: "Flecha Azul",
      photo: "assets/img/cruzeiro/marcelo-ramos.webp",
      photoCredit: {
        author: "Emanuel.aceb",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Marcelo_Ramos_(MR9).png"
      }
    }
  ],
  // Fotos do Wikimedia Commons (licenças livres), baixadas em dez/2026 para assets/img/cruzeiro/.
  carousel: [
    {
      img: "assets/img/cruzeiro/time-1971-mineirao.webp",
      year: "1966",
      title: "Taça Brasil",
      caption: "Tostão e Dirceu Lopes comandam a goleada de 6 a 2 sobre o Santos de Pelé no Mineirão, a caminho do primeiro título nacional.",
      alt: "O time do Cruzeiro no Mineirão, em julho de 1971",
      credit: {
        author: "Arquivo Nacional (Correio da Manhã)",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Time_do_Cruzeiro,_1971.tif"
      }
    },
    {
      img: "assets/img/cruzeiro/libertadores-1976.webp",
      year: "1976",
      title: "A primeira Libertadores",
      caption: "No jogo-desempate em Santiago, Joãozinho marca de falta e o Cruzeiro vence o River Plate por 3 a 2.",
      alt: "Os jogadores do Cruzeiro comemoram um gol no jogo-desempate contra o River Plate",
      credit: {
        author: "El Gráfico",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Cruzeiro_festaja_gol_v_river_playoff_1976.jpg"
      }
    },
    {
      img: "assets/img/cruzeiro/bandeirao-mineirao.webp",
      year: "1997",
      title: "Bicampeão da América",
      caption: "Elivélton marca o gol da vitória por 1 a 0 sobre o Sporting Cristal e o Mineirão celebra a segunda Libertadores.",
      alt: "Bandeirão da torcida no Mineirão, antes da reforma para a Copa de 2014",
      credit: {
        author: "Paulo JC Nogueira",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Mineir%C3%A3o,_Jogo_do_Cruzeiro_-_panoramio.jpg"
      }
    },
    {
      img: "assets/img/cruzeiro/torcida-mineirao.webp",
      year: "2003",
      title: "A Tríplice Coroa",
      caption: "Mineiro, Copa do Brasil e Brasileirão no mesmo ano, com Alex como maestro de um time histórico.",
      alt: "A torcida do Cruzeiro no Mineirão, em 2009",
      credit: {
        author: "Raphaelrsc",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Torcida_do_cruzeiro_no_mineir%C3%A3o.JPG"
      }
    },
    {
      img: "assets/img/cruzeiro/brasileiro-2014.webp",
      year: "2014",
      title: "Bicampeão Brasileiro",
      caption: "Depois do título de 2013, a Raposa conquista o Brasileirão de novo e confirma uma das melhores gerações de sua história.",
      alt: "A festa da entrega da taça no Mineirão, em dezembro de 2014",
      credit: {
        author: "Gabriel DC",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Mineirao_Cruzeiro_Campeao.jpg"
      }
    }
  ],
  // Escalações dos jogos decisivos de cada título, com a fonte de cada uma.
  lineups: {
    1966: {
      title: "Campeão Brasileiro 1966",
      coach: "Técnico: Aírton Moreira",
      formation: "3-2-5 (escrita da época)",
      context: "Primeiro jogo da final da Taça Brasil: Cruzeiro 6 x 2 Santos, no Mineirão, com três gols de Dirceu Lopes. Na volta, o Cruzeiro venceu por 3 a 2 no Pacaembu.",
      rows: [
        ["Raul"],
        ["Pedro Paulo", "William", "Neco"],
        ["Piazza", "Procópio"],
        ["Natal", "Tostão", "Evaldo", "Dirceu Lopes", "Hilton Oliveira"]
      ],
      source: { name: "Trivela", url: "https://trivela.com.br/brasil/no-grande-cruzeiro-x-santos-o-time-de-tostao-ignorou-o-de-pele-e-levou-a-taca-brasil-de-1966/" }
    },
    1976: {
      title: "Campeão da Libertadores 1976",
      coach: "Técnico: Zezé Moreira",
      formation: "4-3-3",
      context: "Jogo-desempate da final: Cruzeiro 3 x 2 River Plate, no Estádio Nacional de Santiago, em 30 de julho de 1976. Gols de Nelinho, Eduardo e Joãozinho, de falta, no fim.",
      rows: [
        ["Raul"],
        ["Nelinho", "Morais", "Darci Menezes", "Vanderlei"],
        ["Piazza", "Zé Carlos", "Eduardo"],
        ["Ronaldo", "Palhinha", "Joãozinho"]
      ],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/1976_Copa_Libertadores_finals" }
    },
    1997: {
      title: "Campeão da Libertadores 1997",
      coach: "Técnico: Paulo Autuori",
      formation: "4-2-3-1",
      context: "Segundo jogo da final: Cruzeiro 1 x 0 Sporting Cristal, no Mineirão, em 13 de agosto de 1997, com gol de Elivélton. Na ida, em Lima, 0 a 0.",
      rows: [
        ["Dida"],
        ["Vítor", "Gélson Baresi", "Wilson Gottardo", "Nonato"],
        ["Donizete Oliveira", "Fabinho"],
        ["Ricardinho", "Palhinha", "Elivélton"],
        ["Marcelo Ramos"]
      ],
      subs: ["Da Silva"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/1997_Copa_Libertadores_finals" }
    },
    2003: {
      title: "Tríplice Coroa 2003",
      coach: "Técnico: Vanderlei Luxemburgo",
      formation: "4-4-2",
      context: "Cruzeiro 5 x 2 Fluminense, no Mineirão, na 45ª rodada, com o título já garantido: dois gols de Alex. A campanha terminou com 100 pontos, 31 vitórias e 102 gols.",
      rows: [
        ["Gomes"],
        ["Maurinho", "Edu Dracena", "Cris", "Leandro"],
        ["Augusto Recife", "Maldonado", "Wendel", "Alex"],
        ["Mota", "Márcio Nobre"]
      ],
      source: { name: "Lance!", url: "https://www.lance.com.br/lancepedia/cruzeiro-5-x-2-fluminense-brasileirao-2003.html" }
    },
    2013: {
      title: "Campeão Brasileiro 2013",
      coach: "Técnico: Marcelo Oliveira",
      formation: "4-2-3-1",
      context: "Vitória 1 x 3 Cruzeiro, no Barradão, em 13 de novembro de 2013: a vitória garantiu o título antes do fim do campeonato. Gols de Willian, Júlio Baptista, que saiu do banco, e Ricardo Goulart.",
      rows: [
        ["Fábio"],
        ["Mayke", "Dedé", "Léo", "Egídio"],
        ["Leandro Guerreiro", "Lucas Silva"],
        ["Willian", "Ricardo Goulart", "Dagoberto"],
        ["Borges"]
      ],
      source: { name: "ESPN", url: "https://www.espn.co.uk/football/lineups/_/gameId/365490" }
    },
    2014: {
      title: "Campeão Brasileiro 2014",
      coach: "Técnico: Marcelo Oliveira",
      formation: "4-4-2",
      context: "Cruzeiro 2 x 1 Goiás, no Mineirão, em 23 de novembro de 2014: o bicampeonato veio com duas rodadas de antecedência. Gols de Ricardo Goulart e Éverton Ribeiro.",
      rows: [
        ["Fábio"],
        ["Mayke", "Léo", "Bruno Rodrigo", "Egídio"],
        ["Lucas Silva", "Henrique", "Éverton Ribeiro", "Willian"],
        ["Ricardo Goulart", "Marcelo Moreno"]
      ],
      subs: ["Eurico", "Nilton", "Júlio Baptista"],
      source: { name: "Conexão Tocantins", url: "https://conexaoto.com.br/2014/11/24/cruzeiro-vence-e-conquista-brasileirao-2014-com-duas-rodadas-de-antecedencia" }
    },
    2017: {
      title: "Campeão da Copa do Brasil 2017",
      coach: "Técnico: Mano Menezes",
      formation: "4-2-3-1",
      context: "Segundo jogo da final: Cruzeiro 0 x 0 Flamengo, no Mineirão, em 27 de setembro de 2017. Título nos pênaltis, por 5 a 3, com gols de Henrique, Léo, Hudson, Diogo Barbosa e Thiago Neves.",
      rows: [
        ["Fábio"],
        ["Ezequiel", "Léo", "Murilo", "Diogo Barbosa"],
        ["Henrique", "Hudson"],
        ["Robinho", "Thiago Neves", "Alisson"],
        ["Raniel"]
      ],
      subs: ["Arrascaeta", "Rafinha", "Élber"],
      source: { name: "Gazeta Esportiva", url: "https://www.gazetaesportiva.com/campeonatos/copa-do-brasil/cruzeiro-bate-o-flamengo-nos-penaltis-e-e-campeao-da-copa-do-brasil/" }
    },
    2018: {
      title: "Hexacampeão da Copa do Brasil 2018",
      coach: "Técnico: Mano Menezes",
      formation: "4-2-3-1",
      context: "Segundo jogo da final: Corinthians 1 x 2 Cruzeiro, na Arena Corinthians, em 17 de outubro de 2018, com gols de Robinho e Arrascaeta. O Cruzeiro foi o primeiro bicampeão seguido do torneio.",
      rows: [
        ["Fábio"],
        ["Edílson", "Dedé", "Léo", "Lucas Romero"],
        ["Henrique", "Ariel Cabral"],
        ["Robinho", "Thiago Neves", "Rafinha"],
        ["Barcos"]
      ],
      subs: ["Arrascaeta", "Raniel", "Lucas Silva"],
      source: { name: "Wikipédia", url: "https://en.wikipedia.org/wiki/2018_Copa_do_Brasil_finals" }
    },
    2026: {
      title: "Campeão Mineiro 2026",
      coach: "Técnico: Tite",
      formation: "4-4-2",
      context: "Final em jogo único: Cruzeiro 1 x 0 Atlético-MG, no Mineirão, em 8 de março de 2026, com gol de Kaio Jorge no segundo tempo. Foi o primeiro título estadual desde 2019.",
      rows: [
        ["Cássio"],
        ["William", "Fabrício Bruno", "Villalba", "Kaiki"],
        ["Christian", "Lucas Silva", "Lucas Romero", "Gerson"],
        ["Kaio Jorge", "Matheus Pereira"]
      ],
      subs: ["Bruno Rodrigues", "Matheus Henrique", "Wanderson"],
      source: { name: "Gazeta Esportiva", url: "https://www.gazetaesportiva.com/minuto-a-minuto/mineiro-2026/cruzeiro-x-atletico-mg/237452/" }
    }
  },
  // Não há ranking publicado de assistências nem de pênaltis defendidos do Cruzeiro;
  // no lugar delas fica o ranking de goleiros por jogos.
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Tostão", value: 245, detail: "1963–1972" },
        { name: "Dirceu Lopes", value: 228, detail: "1963–1979" },
        { name: "Niginho", value: 210, detail: "1929–1947" },
        { name: "Bengala", value: 171, detail: "1927–1939" },
        { name: "Ninão", value: 168, detail: "1923–1938" },
        { name: "Marcelo Ramos", value: 163, detail: "1995–2003" },
        { name: "Palhinha", value: 156, detail: "1968–1984" },
        { name: "Alcides", value: 150, detail: "1931–1948" },
        { name: "Joãozinho", value: 119, detail: "1973–1986" },
        { name: "Evaldo", value: 116, detail: "1966–1975" }
      ],
      source: { name: "Goal (out/2023)", url: "https://www.goal.com/br/listas/os-maiores-artilheiros-da-historia-do-cruzeiro/blt44200643d053160d" }
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Contagem oficial do clube, divulgada em 2026",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Fábio", value: 976, detail: "2000 · 2005–2021" },
        { name: "Zé Carlos", value: 627, detail: "1965–1977" },
        { name: "Dirceu Lopes", value: 605, detail: "1963–1977 · 1979" },
        { name: "Piazza", value: 560, detail: "1964–1977" },
        { name: "Eduardo Amorim", value: 555, detail: "1970–1981" },
        { name: "Raul Plassmann", value: 551, detail: "1966–1978" },
        { name: "Vanderlei", value: 536, detail: "1969–1978" },
        { name: "Henrique", value: 525, detail: "2008–2011 · 2013–2019 · 2020" },
        { name: "Joãozinho", value: 483, detail: "1972–1982 · 1983–1986" },
        { name: "Palhinha", value: 452, detail: "1968–1976 · 1983–1984" }
      ],
      source: { name: "Lance! (ago/2026)", url: "https://www.lance.com.br/cruzeiro/lucas-silva-bate-marca-historica-no-cruzeiro.html" }
    },
    keepers: {
      tab: "Goleiros",
      title: "Goleiros com Mais Jogos",
      subtitle: "Contagem da CruzeiroPédia, atualizada em agosto de 2024",
      unit: "jogos",
      icon: "🧤",
      items: [
        { name: "Fábio", value: 976, detail: "Recordista de jogos do clube" },
        { name: "Raul Plassmann", value: 557, detail: "Campeão da Libertadores de 1976" },
        { name: "Geraldo II", value: 388, detail: "" },
        { name: "Dida", value: 304, detail: "Campeão da Libertadores de 1997" },
        { name: "Paulo César Borges", value: 257, detail: "" },
        { name: "Geraldo I", value: 255, detail: "" },
        { name: "Luiz Antônio", value: 236, detail: "" },
        { name: "Hélio", value: 193, detail: "" },
        { name: "Vítor de Paula", value: 175, detail: "" },
        { name: "Rossi", value: 167, detail: "" }
      ],
      source: { name: "Trivela (ago/2024)", url: "https://trivela.com.br/brasil/cassio-21-goleiro-cruzeiro-seculo-xxi-veja-rankings/" }
    }
  }
};
