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
  subtitle: "A história do Maior de Minas,<br>bicampeão da América e orgulho da Nação Azul.",
  heroStats: [
    { target: 4, label: "Títulos Brasileiros" },
    { target: 2, label: "Libertadores" },
    { target: 6, label: "Copas do Brasil" },
    { target: 20000000, label: "Torcedores no Brasil" }
  ],
  timelineIntro: "Mais de um século de glória, luta e paixão celeste.",
  idolsIntro: "Os que vestiram o azul e viraram religião.",
  momentsIntro: "Cenas que ficaram para sempre na memória da Nação Azul.",
  quote: '"Ser cruzeirense é carregar o <em>azul</em> na alma.<br>É acreditar na Raposa mesmo quando o céu escurece."',
  timeline: [
    {
      year: "1921",
      title: "Fundação",
      text: "Em 2 de janeiro de 1921, imigrantes italianos de Belo Horizonte fundaram a Societá Sportiva Palestra Itália. As cores eram as da bandeira italiana: verde, vermelho e branco. O clube nasceu do orgulho de uma comunidade e cresceu para se tornar o gigante de Minas."
    },
    {
      year: "1942",
      title: "Nasce o Cruzeiro",
      text: "Com a Segunda Guerra Mundial, o governo Vargas proibiu nomes de nações inimigas. O Palestra Itália adotou definitivamente o nome Cruzeiro Esporte Clube, em homenagem à constelação Cruzeiro do Sul, símbolo máximo do Brasil. O azul e branco substituíram o verde e vermelho."
    },
    {
      year: "1966",
      title: "Campeão Brasileiro",
      text: "Liderado por Tostão, o maior jogador da história do clube, o Cruzeiro conquistou a Taça Brasil de 1966 ao vencer o lendário Santos de Pelé. Foi o primeiro título nacional da Raposa, que ainda completou o pentacampeonato mineiro naquela década dourada."
    },
    {
      year: "1976",
      title: "Primeira Libertadores",
      text: "No Mineirão lotado, o Cruzeiro conquistou sua primeira Copa Libertadores da América. Palhinha foi o artilheiro da competição com 13 gols, e Joãozinho marcou o gol do título. Um feito histórico que colocou Minas Gerais no mapa do futebol continental."
    },
    {
      year: "1993",
      title: "Era das Copas do Brasil",
      text: "O Cruzeiro iniciou uma era de domínio na Copa do Brasil, conquistando o primeiro título em 1993. A competição se tornaria a marca registrada da Raposa: seis títulos no total, mais do que qualquer outro clube na história do torneio."
    },
    {
      year: "1997",
      title: "Segunda Libertadores",
      text: "Vinte e um anos após o primeiro título continental, o Cruzeiro voltou a ser campeão da Libertadores. Marcelo Ramos e a geração de ouro de 1997 encantaram a América do Sul. O título consagrou o Cruzeiro como um dos maiores clubes do continente."
    },
    {
      year: "2003",
      title: "A Tríplice Coroa",
      text: "O maior ano da história do Cruzeiro. Sob o comando de Luxemburgo e com Alex e Aristizábal brilhando, o clube conquistou o Campeonato Mineiro, a Copa do Brasil e o Campeonato Brasileiro — 100 pontos, 31 vitórias. A primeira tríplice coroa nacional do futebol brasileiro."
    },
    {
      year: "2013",
      title: "Bi-campeão Brasileiro",
      text: "Com Fábio no gol e uma geração vitoriosa, o Cruzeiro conquistou o Campeonato Brasileiro de 2013 e repetiu o feito em 2014, tornando-se bicampeão consecutivo. O time de Minas mostrou que a Raposa ainda era um gigante do futebol nacional."
    },
    {
      year: "2019",
      title: "O Rebaixamento",
      text: "Após uma crise financeira sem precedentes, o Cruzeiro foi rebaixado pela primeira vez em sua história para a Série B. Um momento de dor para a Nação Azul, que viu seu gigante cair. Mas a história do Cruzeiro sempre foi de superação."
    },
    {
      year: "2021",
      title: "Ronaldo assume a SAF",
      text: "Em dezembro de 2021, Ronaldo Fenômeno — que foi revelado pelo próprio Cruzeiro — adquiriu 90% das ações da SAF do clube. O ex-atacante trouxe nova esperança e gestão profissional. Em 2022, o clube voltou à Série A com o título da Série B."
    },
    {
      year: "2024",
      title: "Nova Era",
      text: "Com Pedro Lourenço assumindo o controle da SAF, o Cruzeiro inicia uma nova era de investimentos e ambições. A Nação Azul acredita que o clube está no caminho certo para voltar a brigar pelos maiores títulos do futebol brasileiro e sul-americano."
    }
  ],
  titles: [
    { count: 4, name: "Campeonato Brasileiro", years: "1966 · 2003 · 2013 · 2014" },
    { count: 38, name: "Campeonato Mineiro", years: "1926 · 1928 ... · 2014 · 2019" },
    { count: 6, name: "Copa do Brasil", years: "1993 · 1996 · 2000 · 2003 · 2017 · 2018" },
    { count: 2, name: "Copa Libertadores", years: "1976 · 1997" },
    { count: 2, name: "Supercopa Libertadores", years: "1991 · 1992" },
    { count: 1, name: "Recopa Sul-Americana", years: "1998" }
  ],
  idols: [
    {
      name: "Tostão",
      position: "Atacante",
      period: "1964 – 1972",
      number: "9",
      games: 378,
      goals: 249,
      quote: "O futebol é uma arte coletiva. Mas às vezes um homem faz a diferença.",
      color: "#003DA5",
      accent: "#FFFFFF",
      initials: "TO",
      badge: "Maior Ídolo da História",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Tost%C3%A3o%20(Eduardo%20Gon%C3%A7alves%20de%20Andrade,%201970).jpg"
    },
    {
      name: "Dirceu Lopes",
      position: "Meia",
      period: "1963 – 1977",
      number: "10",
      games: 608,
      goals: 223,
      quote: "Vesti essa camisa com o coração. O Cruzeiro é minha vida.",
      color: "#002080",
      accent: "#FFFFFF",
      initials: "DL",
      badge: "O Príncipe",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Dirceu%20Lopes%20M%C3%A9xico%2070.png"
    },
    {
      name: "Fábio",
      position: "Goleiro",
      period: "2005 – 2022",
      number: "1",
      games: 976,
      goals: 0,
      secondaryStat: { value: 38, label: "pênaltis def." },
      quote: "Cada defesa era pela Nação Azul. Dei tudo que tinha por esse clube.",
      color: "#001560",
      accent: "#FFFFFF",
      initials: "FA",
      badge: "Maior Goleiro da História",
      photo: "https://conteudo.imguol.com.br/c/esporte/27/2020/01/16/goleiro-fabio-em-treinamento-do-cruzeiro-na-toca-da-raposa-1579199903172_v2_1600x1067.jpg"
    },
    {
      name: "Ronaldo Fenômeno",
      position: "Centroavante",
      period: "1993 – 1994",
      number: "9",
      games: 47,
      goals: 44,
      quote: "O Cruzeiro me deu a vida. Agora eu devolvo esse amor ao clube.",
      color: "#1a2a5e",
      accent: "#FFFFFF",
      initials: "R9",
      badge: "O Fenômeno",
      photo: "https://lncimg.lance.com.br/wp-content-galerias/uploads/2020/06/Ronaldo-Cruzeiro-compressed.jpg"
    },
    {
      name: "Alex",
      position: "Meia",
      period: "1997 – 2004",
      number: "10",
      games: 274,
      goals: 89,
      quote: "A Tríplice Coroa foi o momento mais bonito da minha carreira.",
      color: "#0a1a4a",
      accent: "#FFFFFF",
      initials: "AL",
      badge: "Maestro da Tríplice Coroa",
      photo: "https://conteudo.imguol.com.br/c/esporte/72/2018/01/11/alex-do-cruzeiro-comemora-gol-marcado-contra-o-fluminense-no-brasileiro-de-2003-vencido-pelo-clube-mineiro-1515706770630_v2_1920x1619.jpg"
    },
    {
      name: "Piazza",
      position: "Volante / Zagueiro",
      period: "1964 – 1975",
      number: "5",
      games: 566,
      goals: 42,
      quote: "Jogar pelo Cruzeiro e pela Seleção foi o maior privilégio da minha vida.",
      color: "#0d2b6b",
      accent: "#FFFFFF",
      initials: "PI",
      badge: "Campeão do Mundo 1970",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Wilson%20Piazza.jpg"
    },
    {
      name: "Sorín",
      position: "Lateral-esquerdo",
      period: "2001 – 2004",
      number: "6",
      games: 138,
      goals: 12,
      quote: "A torcida celeste é a mais apaixonada que já vi. Me conquistou para sempre.",
      color: "#152d6e",
      accent: "#FFFFFF",
      initials: "SO",
      badge: "Herói da Tríplice Coroa",
      photo: "https://www.diarioceleste.com.br/wp-content/uploads/2024/04/juan-pablo-sorin-idolo-do-cruzeiro-780x470.jpg.webp"
    },
    {
      name: "Marcelo Ramos",
      position: "Centroavante",
      period: "1994 – 2001",
      number: "9",
      games: 248,
      goals: 162,
      quote: "Marcar pelo Cruzeiro era sempre uma emoção diferente. Amor eterno.",
      color: "#0c2060",
      accent: "#FFFFFF",
      initials: "MR",
      badge: "Herói da Libertadores 1997",
      photo: "https://s2.glbimg.com/fthD2cUrWUDp4kmUOeGTsHiYSm4%3D/340x229%3A1846x1080/690x390/s.glbimg.com/es/ge/f/original/2016/04/29/dsc080341.jpg"
    }
  ],
  carousel: [
    {
      img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80",
      year: "1966",
      title: "Taça Brasil",
      caption: "Tostão e Dirceu Lopes comandam a goleada de 6 a 2 sobre o Santos de Pelé no Mineirão, a caminho do primeiro título nacional."
    },
    {
      img: "https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?w=1200&q=80",
      year: "1976",
      title: "A primeira Libertadores",
      caption: "No jogo-desempate em Santiago, Joãozinho marca de falta e o Cruzeiro vence o River Plate por 3 a 2."
    },
    {
      img: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80",
      year: "1997",
      title: "Bicampeão da América",
      caption: "Elivélton marca o gol da vitória por 1 a 0 sobre o Sporting Cristal e o Mineirão celebra a segunda Libertadores."
    },
    {
      img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80",
      year: "2003",
      title: "A Tríplice Coroa",
      caption: "Mineiro, Copa do Brasil e Brasileirão no mesmo ano, com Alex como maestro de um time histórico."
    },
    {
      img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200&q=80",
      year: "2014",
      title: "Bicampeão Brasileiro",
      caption: "Depois do título de 2013, a Raposa conquista o Brasileirão de novo e confirma uma das melhores gerações de sua história."
    }
  ],
  lineups: {
    1966: {
      title: "Campeão Brasileiro 1966",
      coach: "Técnico: Procópio Cardoso",
      formation: "4-3-3",
      context: "Venceu o Santos de Pelé e conquistou a Taça Brasil, primeiro título nacional.",
      rows: [
        ["Raul"],
        ["Pedro Paulo", "Procópio", "Piazza", "Nonato"],
        ["Zé Carlos", "Dirceu Lopes", "Jairzinho"],
        ["Joãozinho", "Tostão", "Niginho"]
      ],
      bench: ["Aldair", "Eduardo Amorim", "Natal", "Palhinha", "Bengala"]
    },
    1976: {
      title: "Campeão da Libertadores 1976",
      coach: "Técnico: Ênio Andrade",
      formation: "4-3-3",
      context: "Primeiro título continental. Palhinha artilheiro com 13 gols na competição.",
      rows: [
        ["Raul"],
        ["Nelinho", "Perfumo", "Piazza", "Rodrigues Neto"],
        ["Zé Carlos", "Eduardo Amorim", "Dirceu Lopes"],
        ["Joãozinho", "Palhinha", "Jairzinho"]
      ],
      bench: ["Aldair", "Chico", "Nonato", "Marcelo", "Paulo Isidoro"]
    },
    1997: {
      title: "Campeão da Libertadores 1997",
      coach: "Técnico: Vanderlei Luxemburgo",
      formation: "4-4-2",
      context: "Segundo título continental. Marcelo Ramos e Aristizábal foram os artilheiros.",
      rows: [
        ["Dida"],
        ["Rogério", "Luisão", "Paulo André", "Nonato"],
        ["Ricardinho", "Zé Elias", "Marcelinho", "Sorín"],
        ["Marcelo Ramos", "Aristizábal"]
      ],
      bench: ["Flávio", "Maicon", "Eduardo Amorim", "Alex", "Deivid"]
    },
    2003: {
      title: "Tríplice Coroa 2003",
      coach: "Técnico: Vanderlei Luxemburgo",
      formation: "4-4-2",
      context: "O maior ano da história: Mineiro, Copa do Brasil e Brasileirão. 100 pontos.",
      rows: [
        ["Fábio"],
        ["Maicon", "Luizão", "Rodrigo Burity", "Sorín"],
        ["Ricardinho", "Zé Elias", "Alex", "Everton Ribeiro"],
        ["Aristizábal", "Deivid"]
      ],
      bench: ["Flávio", "Nonato", "Maldonado", "Marcelo Ramos", "Montillo"]
    },
    2013: {
      title: "Campeão Brasileiro 2013",
      coach: "Técnico: Marcelo Oliveira",
      formation: "4-2-3-1",
      context: "Primeiro de dois títulos consecutivos do Brasileirão com Fábio capitão.",
      rows: [
        ["Fábio"],
        ["Mayke", "Bruno Rodrigo", "Dedé", "Egídio"],
        ["Henrique", "Willian"],
        ["Everton Ribeiro", "Montillo", "Raniel"],
        ["Dagoberto"]
      ],
      bench: ["Giovanni", "Ceará", "Léo", "Anselmo Ramon", "Rafael Marques"]
    },
    2018: {
      title: "Hexacampeão Copa do Brasil 2018",
      coach: "Técnico: Mano Menezes",
      formation: "4-1-4-1",
      context: "Primeiro bicampeão consecutivo da Copa do Brasil. Fábio capitão lendário.",
      rows: [
        ["Fábio"],
        ["Edilson", "Léo", "Murilo", "Diogo Barbosa"],
        ["Henrique"],
        ["Robinho", "Lucas Silva", "Thiago Neves", "Rafinha"],
        ["Fred"]
      ],
      bench: ["Rafael Cabral", "Ezequiel", "Ariel Cabral", "Sassá", "David"]
    },
    2022: {
      title: "Campeão da Série B 2022",
      coach: "Técnico: Paulo Pezzolano",
      formation: "4-3-3",
      context: "Retorno à elite com Ronaldo Fenômeno como dono do clube. Acesso conquistado.",
      rows: [
        ["Rafael Cabral"],
        ["Rafa Silva", "Luciano Castán", "Eduardo Brock", "Zé Ivaldo"],
        ["Willian Oliveira", "Rodrigo Dourado", "Filipe Machado"],
        ["Matheus Pereira", "Bruno José", "Edu"]
      ],
      bench: ["Waguininho", "Giovanni", "Bissoli"]
    },
    2024: {
      title: "Geração 2024 — Nova Era",
      coach: "Técnico: Fernando Diniz",
      formation: "4-2-3-1",
      context: "Pedro Lourenço assume a SAF. Cássio chega e Kaio Jorge lidera o ataque.",
      rows: [
        ["Cássio"],
        ["William", "Zé Ivaldo", "João Marcelo", "Marlon"],
        ["Lucas Silva", "Walace"],
        ["Matheus Pereira", "Ramiro", "Rafa Silva"],
        ["Kaio Jorge"]
      ],
      bench: ["Anderson", "Neris", "Villalba", "Barreal", "Arthur Gomes"]
    }
  },
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Tostão", value: 249, detail: "1964–1972" },
        { name: "Dirceu Lopes", value: 223, detail: "1963–1977" },
        { name: "Niginho", value: 208, detail: "1930s–1940s" },
        { name: "Bengala", value: 172, detail: "1930s–1940s" },
        { name: "Marcelo Ramos", value: 162, detail: "1994–2001" },
        { name: "Palhinha", value: 156, detail: "1968–1984" },
        { name: "Ninão", value: 145, detail: "1940s–1950s" },
        { name: "Joãozinho", value: 118, detail: "1969–1984" },
        { name: "Alex", value: 89, detail: "1997–2004" },
        { name: "Aristizábal", value: 85, detail: "1997–2004" }
      ]
    },
    assists: {
      title: "Top 10 Assistentes",
      subtitle: "Assistências registradas na história do clube",
      unit: "assistências",
      icon: "🎯",
      items: [
        { name: "Alex", value: 134, detail: "1997–2004" },
        { name: "Dirceu Lopes", value: 118, detail: "1963–1977" },
        { name: "Everton Ribeiro", value: 92, detail: "2011–2013" },
        { name: "Ricardinho", value: 88, detail: "1995–2003" },
        { name: "Montillo", value: 76, detail: "2009–2014" },
        { name: "Thiago Neves", value: 68, detail: "2015–2019" },
        { name: "Sorín", value: 54, detail: "2001–2004" },
        { name: "Matheus Pereira", value: 47, detail: "2022–atual" },
        { name: "Nilton", value: 43, detail: "2010–2014" },
        { name: "Zé Carlos", value: 41, detail: "1966–1977" }
      ]
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Partidas disputadas com a camisa celeste",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Fábio", value: 976, detail: "Goleiro · 2005–2022" },
        { name: "Nonato", value: 617, detail: "Lateral-esq · 1960s–1970s" },
        { name: "Dirceu Lopes", value: 608, detail: "Meia · 1963–1977" },
        { name: "Piazza", value: 566, detail: "Volante · 1964–1975" },
        { name: "Eduardo Amorim", value: 556, detail: "Volante · 1970–1981" },
        { name: "Zé Carlos", value: 541, detail: "Volante · 1966–1977" },
        { name: "Joãozinho", value: 485, detail: "Atacante · 1969–1984" },
        { name: "Nelinho", value: 411, detail: "Lateral-dir · 1973–1982" },
        { name: "Alex", value: 274, detail: "Meia · 1997–2004" },
        { name: "Marcelo Ramos", value: 248, detail: "Atacante · 1994–2001" }
      ]
    },
    saves: {
      title: "Top 10 Pegadores de Pênaltis",
      subtitle: "Cobranças defendidas na história do clube",
      unit: "pênaltis",
      icon: "🧤",
      items: [
        { name: "Fábio", value: 38, detail: "976 jogos · 2005–2022" },
        { name: "Raul", value: 22, detail: "Goleiro · 1960s–1970s" },
        { name: "Rafael Cabral", value: 14, detail: "2018–2024" },
        { name: "Dida", value: 11, detail: "1995–2000" },
        { name: "Cássio", value: 6, detail: "2024–atual" },
        { name: "Giovanni", value: 5, detail: "2010–2016" },
        { name: "Flávio", value: 4, detail: "1995–2004" },
        { name: "Anderson", value: 3, detail: "2022–atual" },
        { name: "Altair", value: 2, detail: "1980s" },
        { name: "Jayme", value: 2, detail: "1950s" }
      ]
    }
  }
};
