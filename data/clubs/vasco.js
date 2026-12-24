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
    { target: 24, label: "Campeonatos Cariocas" }
  ],
  timelineIntro: "Uma trajetória de pioneirismo, inclusão, craques e grandes conquistas no futebol brasileiro.",
  idolsIntro: "Ídolos que transformaram São Januário em um dos palcos mais tradicionais do país.",
  momentsIntro: "As camisas, viradas e conquistas que atravessaram gerações vascaínas.",
  quote: "“Ser vascaíno é ter a Cruz de Malta<br>como símbolo de coragem e resistência.”",
  featuredLineup: 1998,
  // Fatos da linha do tempo conferidos em dez/2026 na Wikipédia (pt.wikipedia.org/wiki/Club_de_Regatas_Vasco_da_Gama),
  // nas súmulas do NetVasco (1948, 1998, 2000), na Wikipédia das temporadas (1974, 1989, 1997, 2011) e no Lance! (Edmundo).
  timeline: [
    {
      year: "1898",
      title: "Fundação",
      text: "Em 21 de agosto de 1898, 62 jovens imigrantes portugueses e luso-descendentes fundaram, no bairro da Saúde, no Rio, um clube de remo. O nome lembra os 400 anos da viagem de Vasco da Gama à Índia. O futebol chegou em 1915, com a incorporação do Lusitânia Sport Club."
    },
    {
      year: "1923",
      title: "Os Camisas Negras",
      text: "No ano de estreia na elite, o Vasco foi campeão carioca com um time formado principalmente por jogadores negros e da classe operária, que ficou conhecido como os Camisas Negras."
    },
    {
      year: "1924",
      title: "A Resposta Histórica",
      text: "A nova liga dos grandes clubes exigiu que o Vasco afastasse doze jogadores, todos negros. O presidente José Augusto Prestes recusou por carta, num documento que virou marco da luta contra o racismo no futebol brasileiro."
    },
    {
      year: "1927",
      title: "São Januário",
      text: "Construído em dez meses com dinheiro arrecadado entre os torcedores, São Januário foi inaugurado em 21 de abril de 1927. Foi o maior estádio do Brasil até a inauguração do Pacaembu."
    },
    {
      year: "1948",
      title: "Campeão Sul-Americano",
      text: "O Expresso da Vitória ganhou invicto o Campeonato Sul-Americano de Campeões, em Santiago, no Chile. O empate sem gols com o River Plate, no último jogo, garantiu o título."
    },
    {
      year: "1974",
      title: "Primeiro Brasileiro",
      text: "Com Roberto Dinamite no ataque, o Vasco venceu o Cruzeiro por 2 a 1 no Maracanã, na final, e ganhou seu primeiro Campeonato Brasileiro."
    },
    {
      year: "1989",
      title: "Bicampeão Brasileiro",
      text: "Com Bebeto, Bismarck e Sorato, o Vasco venceu o São Paulo por 1 a 0 no Morumbi, com gol de Sorato, e conquistou o segundo título brasileiro."
    },
    {
      year: "1997",
      title: "Tricampeão Brasileiro",
      text: "Edmundo fez 29 gols em 28 jogos no Brasileirão, e o Vasco ficou com o título depois de dois empates sem gols com o Palmeiras na final."
    },
    {
      year: "1998",
      title: "Libertadores do centenário",
      text: "No ano em que completou cem anos, o Vasco venceu o Barcelona do Equador nos dois jogos da final, por 2 a 0 em São Januário e por 2 a 1 em Guayaquil, e conquistou a Libertadores."
    },
    {
      year: "2000",
      title: "A Virada do Século",
      text: "Perdendo por 3 a 0 para o Palmeiras no intervalo da final da Copa Mercosul, o Vasco virou para 4 a 3, com três gols de Romário. Na mesma temporada, ganhou a Copa João Havelange, seu quarto título brasileiro, decidido em janeiro de 2001."
    },
    {
      year: "2008",
      title: "O primeiro rebaixamento",
      text: "Em 2008, o Vasco caiu para a Série B pela primeira vez. Voltaria a ser rebaixado em 2013, 2015 e 2020, sempre retornando à elite."
    },
    {
      year: "2011",
      title: "Campeão da Copa do Brasil",
      text: "Depois do 1 a 0 em São Januário, o Vasco perdeu por 3 a 2 para o Coritiba no Couto Pereira, mas ficou com a taça pelos gols marcados fora de casa."
    },
    {
      year: "2022",
      title: "A SAF",
      text: "O Vasco vendeu 70% de sua SAF à empresa americana 777 Partners. Em 2024, a 777 foi afastada do controle do futebol do clube."
    },
    {
      year: "2025",
      title: "De volta a uma final",
      text: "O Vasco chegou de novo à final da Copa do Brasil e perdeu para o Corinthians por 2 a 1 no placar agregado."
    }
  ],
  titles: [
    { count: 4, name: "Campeonato Brasileiro", years: "1974 · 1989 · 1997 · 2000" },
    { count: 24, name: "Campeonato Carioca", years: "1923 · 1924 · 1929 ... · 2003 · 2015 · 2016" },
    { count: 1, name: "Copa Libertadores", years: "1998" },
    { count: 1, name: "Copa do Brasil", years: "2011" },
    { count: 1, name: "Copa Mercosul", years: "2000" },
    { count: 1, name: "Campeonato Sul-Americano de Campeões", years: "1948" }
  ],
  // Números dos ídolos (jogos e gols pelo Vasco), conferidos em dez/2026:
  // - Roberto Dinamite 1.110 jogos/708 gols e Ademir 429/301: NetVasco (mar/2024, com dados do ge) e Lancepédia do Lance! (2026)
  // - Romário 402/313 e Juninho Pernambucano 393/76: fichas do NetVasco (atualizadas em jul/2022).
  //   O ranking de artilheiros (ge) dá 326 gols ao Romário, com outro critério de contagem.
  // - Edmundo 244/138: Lancepédia do Lance! (mai/2026; o NetVasco conta 137 gols)
  // - Barbosa 451 jogos e Carlos Germano 632: ranking de jogos do Lance! (out/2024); 6 Cariocas do Barbosa: Lancepédia
  // - Pinga: 250 gols (ranking de artilheiros) e 461 jogos (ranking de jogos)
  // - Ademir e Pinga ficam sem número de camisa: não achei fonte para ele.
  idols: [
    {
      name: "Roberto Dinamite",
      position: "Centroavante",
      period: "1971 – 1979 · 1980 – 1989 · 1991 – 1993",
      number: "10",
      games: 1110,
      goals: 708,
      highlight: "Maior artilheiro e recordista de jogos do clube, ganhou o Brasileirão de 1974 e cinco Campeonatos Cariocas.",
      color: "#111820",
      initials: "RD",
      badge: "Maior artilheiro do clube",
      photo: "assets/img/vasco/roberto-dinamite.webp",
      photoCredit: {
        author: "El Gráfico",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Sabella_roberto_dinamita_1984.jpg"
      }
    },
    {
      name: "Romário",
      position: "Atacante",
      period: "1985 – 1988 · 1999 – 2002 · 2005 – 2007",
      number: "11",
      games: 402,
      goals: 313,
      highlight: "Fez três gols na virada por 4 a 3 sobre o Palmeiras na final da Mercosul de 2000 e marcou pelo Vasco, em 2007, o milésimo gol da carreira.",
      color: "#17202a",
      initials: "RO",
      badge: "Baixinho",
      photo: "assets/img/vasco/romario.webp",
      photoCredit: {
        author: "Rob Croes/Anefo (Nationaal Archief)",
        license: "CC0",
        url: "https://commons.wikimedia.org/wiki/File:Training_PSV_voor_de_Europa_Cup_I_wedstrijd_tegen_Real_Madrid,_voetballer_Romari,_Bestanddeelnr_934-4107_(cropped).jpg"
      }
    },
    {
      name: "Edmundo",
      position: "Atacante",
      period: "Cinco passagens, de 1992 a 2008",
      number: "07",
      games: 244,
      goals: 138,
      highlight: "Artilheiro do Brasileirão de 1997, com 29 gols em 28 jogos, no tricampeonato brasileiro do Vasco.",
      color: "#101820",
      initials: "ED",
      badge: "Animal",
      photo: "assets/img/vasco/edmundo.webp",
      photoCredit: {
        author: "Alex Carvalho",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:EdmundoVasco2008.jpg"
      }
    },
    {
      name: "Juninho Pernambucano",
      position: "Meia",
      period: "1995 – 2001 · 2011 – 2012 · 2013",
      number: "08",
      games: 393,
      goals: 76,
      highlight: "Campeão brasileiro em 1997 e 2000, da Libertadores de 1998 e da Copa Mercosul de 2000.",
      color: "#1a2028",
      initials: "JP",
      badge: "Campeão da América 1998",
      photo: "assets/img/vasco/juninho-pernambucano.webp",
      photoCredit: {
        author: "TV Brasil",
        license: "CC BY 3.0 br",
        url: "https://commons.wikimedia.org/wiki/File:Juninho_Pernambucano.JPG"
      }
    },
    {
      name: "Ademir de Menezes",
      position: "Centroavante",
      period: "1942 – 1945 · 1948 – 1956",
      number: "",
      games: 429,
      goals: 301,
      highlight: "Terceiro maior artilheiro do clube, foi o goleador do Expresso da Vitória e o artilheiro da Copa do Mundo de 1950.",
      color: "#161d24",
      initials: "AM",
      badge: "Queixada",
      photo: "assets/img/vasco/ademir.webp",
      photoCredit: {
        author: "Autor desconhecido",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Ademir_Marques_de_Menezes.png"
      }
    },
    {
      name: "Barbosa",
      position: "Goleiro",
      period: "1945 – 1955 · 1958 – 1961",
      number: "01",
      games: 451,
      goals: 0,
      secondaryStat: { value: 6, label: "Cariocas" },
      highlight: "Goleiro do Expresso da Vitória, ganhou o Sul-Americano de Campeões de 1948 e seis Campeonatos Cariocas.",
      color: "#20242a",
      initials: "BA",
      badge: "Expresso da Vitória",
      photo: "assets/img/vasco/barbosa.webp",
      photoCredit: {
        author: "Acervo do C.R. Vasco da Gama",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Vasco45_barbosa.jpg"
      }
    },
    {
      name: "Carlos Germano",
      position: "Goleiro",
      period: "1990 – 2004",
      number: "01",
      games: 632,
      goals: 0,
      highlight: "Segundo jogador com mais jogos pelo clube, foi o goleiro das finais do Brasileirão de 1997 e da Libertadores de 1998.",
      color: "#1c222b",
      initials: "CG",
      badge: "Goleiro do centenário"
    },
    {
      name: "Pinga",
      position: "Atacante",
      period: "1953 – 1961",
      number: "",
      games: 461,
      goals: 250,
      highlight: "Quarto maior artilheiro da história do clube e sexto jogador com mais jogos pelo Vasco.",
      color: "#18232c",
      initials: "PI",
      badge: "250 gols pelo Vasco",
      photo: "assets/img/vasco/pinga.webp",
      photoCredit: {
        author: "Revista Vida do Crack",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:PingaVasco.jpg"
      }
    }
  ],
  // Fotos do Wikimedia Commons (licenças livres), baixadas em dez/2026 para assets/img/vasco/.
  carousel: [
    {
      img: "assets/img/vasco/sul-americano-1948.webp",
      year: "1948",
      title: "Expresso da Vitória",
      caption: "Com um empate sem gols contra o River Plate, o Vasco termina invicto o Sul-Americano de Campeões, em Santiago.",
      alt: "O time do Vasco campeão do Sul-Americano de Campeões, na revista chilena Estadio",
      credit: {
        author: "Revista Estadio",
        license: "Domínio público",
        url: "https://commons.wikimedia.org/wiki/File:Vasco_da_Gama_en_el_Sudamericano_de_Campeones,_Estadio,_1948-04-03_(255).jpg"
      }
    },
    {
      img: "assets/img/vasco/edmundo-2008.webp",
      year: "1997",
      title: "Edmundo em estado de graça",
      caption: "O Animal faz 29 gols no Brasileirão e conduz o Vasco ao terceiro título nacional.",
      alt: "Edmundo com a camisa do Vasco, em 2008",
      credit: {
        author: "Alex Carvalho",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:EdmundoVasco2008.jpg"
      }
    },
    {
      img: "assets/img/vasco/sao-januario.webp",
      year: "1998",
      title: "A Libertadores do centenário",
      caption: "A Cruz de Malta conquista a América no ano em que completa cem anos.",
      alt: "Vista aérea de São Januário, em 2016",
      credit: {
        author: "Diego Baravelli",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_de_S%C3%A3o_Janu%C3%A1rio_by_Diego_Baravelli.jpg"
      }
    },
    {
      img: "assets/img/vasco/torcida-maracana-2006.webp",
      year: "2000",
      title: "A Virada do Século",
      caption: "Perdendo por 3 a 0 no intervalo, o Vasco vira para 4 a 3 sobre o Palmeiras e ganha a Copa Mercosul.",
      alt: "O bandeirão da torcida do Vasco no Maracanã, em 2006",
      credit: {
        author: "Ivan Hernández",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Torcida_do_Vasco.jpg"
      }
    }
  ],
  // Escalações dos jogos decisivos de cada título, com a fonte de cada uma.
  lineups: {
    1948: {
      title: "Campeão Sul-Americano 1948",
      coach: "Técnico: Flávio Costa",
      formation: "2-3-5",
      context: "Último jogo do Sul-Americano de Campeões: Vasco 0 x 0 River Plate, no Estádio Nacional de Santiago, em 14 de março de 1948. O empate garantiu o título invicto.",
      rows: [
        ["Barbosa"],
        ["Augusto", "Wilson"],
        ["Ely", "Danilo", "Jorge"],
        ["Djalma", "Maneca", "Friaça", "Ismael", "Chico"]
      ],
      subs: ["Rafagnelli", "Lelé", "Dimas"],
      source: { name: "NetVasco", url: "https://netvasco.com.br/historia/decisoes/Sumula19480314.html" }
    },
    1974: {
      title: "Campeão Brasileiro 1974",
      coach: "Técnico: Mário Travaglini",
      formation: "4-3-3",
      context: "Final: Vasco 2 x 1 Cruzeiro, no Maracanã, em 1º de agosto de 1974, com gols de Ademir e Jorginho Carvoeiro. Primeiro título brasileiro do clube.",
      rows: [
        ["Andrada"],
        ["Fidelis", "Miguel", "Moisés", "Alfinete"],
        ["Alcir", "Zanata", "Ademir"],
        ["Jorginho Carvoeiro", "Roberto Dinamite", "Luis Carlos"]
      ],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1974" }
    },
    1989: {
      title: "Campeão Brasileiro 1989",
      coach: "Técnico: Nelsinho Rosa",
      formation: "4-3-3",
      context: "Final: São Paulo 0 x 1 Vasco, no Morumbi, em 16 de dezembro de 1989, com gol de Sorato.",
      rows: [
        ["Acácio"],
        ["Luiz Carlos Winck", "Quiñonez", "Marco Aurélio", "Mazinho"],
        ["Zé do Carmo", "Boiadeiro", "Bismarck"],
        ["Sorato", "Bebeto", "William"]
      ],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1989" }
    },
    1997: {
      title: "Campeão Brasileiro 1997",
      coach: "Técnico: Antônio Lopes",
      formation: "4-4-2",
      context: "Segundo jogo da final: Vasco 0 x 0 Palmeiras, no Maracanã, em 21 de dezembro de 1997. Os dois jogos da decisão terminaram sem gols.",
      rows: [
        ["Carlos Germano"],
        ["Válber", "Odvan", "Mauro Galvão", "Felipe"],
        ["Luisinho", "Nasa", "Juninho", "Ramon"],
        ["Edmundo", "Evair"]
      ],
      subs: ["Pedrinho", "Nélson"],
      source: { name: "Wikipédia", url: "https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_1997" }
    },
    1998: {
      title: "Campeão da Libertadores 1998",
      coach: "Técnico: Antônio Lopes",
      formation: "4-4-2",
      context: "Segundo jogo da final: Barcelona 1 x 2 Vasco, em Guayaquil, em 26 de agosto de 1998, com gols de Luizão e Donizete. Na ida, em São Januário, 2 a 0.",
      rows: [
        ["Carlos Germano"],
        ["Vágner", "Odvan", "Mauro Galvão", "Felipe"],
        ["Luisinho", "Nasa", "Juninho", "Pedrinho"],
        ["Donizete", "Luizão"]
      ],
      subs: ["Vítor", "Ramón", "Alex"],
      source: { name: "NetVasco", url: "https://netvasco.com.br/historia/decisoes/Sumula19980826.html" }
    },
    2000: {
      title: "Campeão da Copa Mercosul 2000",
      coach: "Técnico: Joel Santana",
      formation: "4-4-2",
      context: "A Virada do Século: Palmeiras 3 x 4 Vasco, no Parque Antártica, em 20 de dezembro de 2000. Romário fez três gols, dois de pênalti, e Juninho Paulista marcou o outro.",
      rows: [
        ["Hélton"],
        ["Clébson", "Odvan", "Júnior Baiano", "Jorginho Paulista"],
        ["Nasa", "Jorginho", "Juninho Pernambucano", "Juninho Paulista"],
        ["Romário", "Euller"]
      ],
      subs: ["Viola", "Paulo Miranda", "Mauro Galvão"],
      source: { name: "NetVasco", url: "https://netvasco.com.br/historia/decisoes/Sumula20001220.html" }
    },
    2011: {
      title: "Campeão da Copa do Brasil 2011",
      coach: "Técnico: Ricardo Gomes",
      formation: "4-4-2",
      context: "Segundo jogo da final: Coritiba 3 x 2 Vasco, no Couto Pereira, em 8 de junho de 2011, com gols de Alecsandro e Éder Luís. Com o 1 a 0 da ida, o Vasco foi campeão pelos gols fora de casa.",
      rows: [
        ["Fernando Prass"],
        ["Allan", "Dedé", "Anderson Martins", "Ramon"],
        ["Eduardo Costa", "Rômulo", "Felipe", "Diego Souza"],
        ["Éder Luís", "Alecsandro"]
      ],
      source: { name: "NetVasco", url: "https://www.netvasco.com.br/n/248894/confira-como-foi-a-escalacao-do-vasco-para-a-final-da-copa-do-brasil-2011-contra-o-coritiba" }
    }
  },
  // Não há ranking publicado e confiável de assistências nem de pênaltis defendidos do Vasco.
  stats: {
    scorers: {
      title: "Top 10 Artilheiros",
      subtitle: "Gols marcados na história do clube",
      unit: "gols",
      icon: "⚽",
      items: [
        { name: "Roberto Dinamite", value: 708, detail: "1971–1979 · 1980–1989 · 1991–1993" },
        { name: "Romário", value: 326, detail: "1985–1988 · 2000–2002 · 2005–2008" },
        { name: "Ademir de Menezes", value: 301, detail: "1942–1945 · 1948–1956" },
        { name: "Pinga", value: 250, detail: "1953–1961" },
        { name: "Russinho", value: 230, detail: "1924–1934" },
        { name: "Ipojucan", value: 225, detail: "1944–1954" },
        { name: "Vavá", value: 191, detail: "1952–1958" },
        { name: "Sabará", value: 165, detail: "1952–1964" },
        { name: "Lelé", value: 147, detail: "1943–1948" },
        { name: "Valdir Bigode", value: 144, detail: "1992–1994 · 2002–2004" }
      ],
      source: { name: "NetVasco, com dados do ge (mar/2024)", url: "https://www.netvasco.com.br/n/333702/confira-lista-e-numero-de-gols-dos-10-maiores-artilheiros-da-historia-do-vasco" }
    },
    games: {
      title: "Top 10 com Mais Jogos",
      subtitle: "Partidas disputadas pelo Vasco",
      unit: "jogos",
      icon: "👕",
      items: [
        { name: "Roberto Dinamite", value: 1110, detail: "1971–1993" },
        { name: "Carlos Germano", value: 632, detail: "1990–2004" },
        { name: "Sabará", value: 576, detail: "1952–1964" },
        { name: "Mazarópi", value: 477, detail: "1974–1983" },
        { name: "Alcir Portella", value: 468, detail: "1964–1975" },
        { name: "Pinga", value: 461, detail: "1953–1961" },
        { name: "Acácio", value: 459, detail: "1982–1991" },
        { name: "Barbosa", value: 451, detail: "1945–1961" },
        { name: "Coronel", value: 449, detail: "1955–1963" },
        { name: "Paulinho de Almeida", value: 436, detail: "1954–1965" }
      ],
      source: { name: "Lance! (out/2024)", url: "https://www.lance.com.br/vasco/jogadores-com-mais-jogos-pelo-vasco.html" }
    }
  }
};
