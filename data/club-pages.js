const img = {
  football: [
    'https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?w=1200&q=80',
    'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80',
    'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80',
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80'
  ]
};

const buildStats = (club, scorers, assists, games, saves) => ({
  scorers: { title: 'Top artilheiros', subtitle: `Gols marcados na história do ${club}`, unit: 'gols', icon: '⚽', items: scorers },
  assists: { title: 'Top assistentes', subtitle: `Assistências registradas no ${club}`, unit: 'assistências', icon: '🎯', items: assists },
  games: { title: 'Mais jogos', subtitle: `Partidas disputadas pelo ${club}`, unit: 'jogos', icon: '👕', items: games },
  saves: { title: 'Defesas de pênaltis', subtitle: 'Levantamento histórico do clube', unit: 'pênaltis', icon: '🧤', items: saves },
});

export const clubPages = {
  'sao-paulo': {
    name: 'São Paulo Futebol Clube', shortName: 'SPFC', founded: 'Desde 1930', crest: 'https://crests.football-data.org/1776.png',
    theme: 'club--sao-paulo', heroAccent: 'São Paulo', heroLines: ['São Paulo', 'Futebol Clube'],
    subtitle: 'A história do Tricolor Paulista,<br>um dos clubes mais vitoriosos do futebol brasileiro.',
    heroStats: [{ target: 6, label: 'Brasileiros' }, { target: 3, label: 'Libertadores' }, { target: 3, label: 'Mundiais' }, { target: 22000000, label: 'Torcedores no Brasil' }],
    timelineIntro: 'Mais de nove décadas de conquistas, craques e noites inesquecíveis no Morumbi.',
    idolsIntro: 'Os nomes que fizeram o Tricolor ser reconhecido em todos os continentes.',
    momentsIntro: 'Decisões, heróis e capítulos eternos da história tricolor.',
    quote: '“Ser são-paulino é carregar três cores<br>e uma história que nunca termina.”',
    timeline: [
      { year: '1930', title: 'Fundação', text: 'O São Paulo Futebol Clube nasce em 25 de janeiro, reunindo a tradição do futebol paulista e a ambição de construir um clube grande.' },
      { year: '1935', title: 'Reconstrução', text: 'Depois de um período de dificuldades, o clube é reorganizado e retoma sua trajetória com a identidade tricolor fortalecida.' },
      { year: '1992', title: 'Primeira Libertadores', text: 'Com Telê Santana, Raí e uma geração brilhante, o São Paulo conquista sua primeira Libertadores e inicia uma era internacional.' },
      { year: '1992', title: 'Mundial de Tóquio', text: 'O Tricolor vence o Barcelona de Cruyff no Japão e conquista o primeiro Mundial de Clubes de sua história.' },
      { year: '2005', title: 'Tríplice coroa internacional', text: 'A equipe de Paulo Autuori vence Paulista, Libertadores e Mundial no mesmo ano, com Rogério Ceni como capitão.' },
      { year: '2023', title: 'Copa do Brasil', text: 'O São Paulo conquista pela primeira vez a Copa do Brasil, completando sua coleção de grandes troféus nacionais.' }
    ],
    titles: [
      { count: 6, name: 'Campeonato Brasileiro', years: '1977 · 1986 · 1991 · 2006 · 2007 · 2008' },
      { count: 22, name: 'Campeonato Paulista', years: '1931 · 1943 · 1975 · 1989 · 2000 · 2021' },
      { count: 3, name: 'Copa Libertadores', years: '1992 · 1993 · 2005' },
      { count: 3, name: 'Mundial de Clubes', years: '1992 · 1993 · 2005' },
      { count: 1, name: 'Copa do Brasil', years: '2023' },
      { count: 2, name: 'Recopa Sul-Americana', years: '1993 · 1994' }
    ],
    idols: [
      { name: 'Rogério Ceni', position: 'Goleiro', period: '1993 – 2015', number: '01', games: 1237, goals: 131, quote: 'O São Paulo é a minha vida.', color: '#5a0b16', initials: 'RC', badge: 'M1TO', photo: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Rog%C3%A9rio_Ceni_2008.jpg' },
      { name: 'Raí', position: 'Meia', period: '1987 – 1993 · 1998', number: '10', games: 395, goals: 128, quote: 'Aqui aprendi que a camisa pesa e inspira.', color: '#24101a', initials: 'RA', badge: 'Maestro Tricolor', photo: 'https://static.gazetaesportiva.com/uploads/imagem/2020/06/05/Ra%C3%AD.png' },
      { name: 'Kaká', position: 'Meia-atacante', period: '2001 – 2003 · 2014', number: '08', games: 155, goals: 51, quote: 'Foi no São Paulo que tudo começou.', color: '#26131a', initials: 'KK', badge: 'Bola de Ouro', photo: 'https://www.saopaulo92.com.br/Anexos/e9c713b8-ef54-4a07-b4e2-3f6c21acb003/pages.core.institucional/c0396909-5e05-4bdf-86e1-9459ab3b3d68/DsSistema/DRQjMn1W4AEMoku.jpg' },
      { name: 'Luís Fabiano', position: 'Centroavante', period: '2001 – 2004 · 2011 – 2015', number: '09', games: 347, goals: 212, quote: 'O Morumbi sempre foi minha casa.', color: '#3a1019', initials: 'LF', badge: 'Fabuloso', photo: 'https://cdn-img.zerozero.pt/img/planteis/new/17/06/2431706_luis_fabiano_20251009064747.png' },
      { name: 'Careca', position: 'Centroavante', period: '1983 – 1987', number: '09', games: 194, goals: 115, quote: 'Vestir o Tricolor foi uma honra enorme.', color: '#1f1720', initials: 'CA', badge: 'Artilheiro de Ouro', photo: 'https://static.gazetaesportiva.com/uploads/imagem/2020/07/01/00150759.jpg' },
      { name: 'Lugano', position: 'Zagueiro', period: '2003 – 2006 · 2016 – 2017', number: '05', games: 213, goals: 13, quote: 'A raça do São Paulo não se negocia.', color: '#211019', initials: 'DL', badge: 'Xerife', }
    ],
    carousel: [
      { img: img.football[0], year: '1992', title: 'Mundial de Tóquio', caption: 'Raí comanda o São Paulo na vitória sobre o Barcelona e na conquista do primeiro Mundial.' },
      { img: img.football[1], year: '1993', title: 'Bicampeão mundial', caption: 'O Tricolor supera o Milan e confirma sua força no cenário internacional.' },
      { img: img.football[2], year: '2005', title: 'A geração de ouro', caption: 'Rogério Ceni ergue a taça da Libertadores e prepara o time para mais uma glória mundial.' },
      { img: img.football[3], year: '2023', title: 'Copa do Brasil', caption: 'O São Paulo conquista uma taça inédita e celebra com a torcida no Morumbi.' }
    ],
    lineups: {
      1992: { title: 'Campeão Mundial 1992', coach: 'Técnico: Telê Santana', formation: '4-4-2', context: 'A primeira grande conquista internacional do Tricolor.', rows: [['Zetti'], ['Vítor', 'Adílson', 'Ronaldão', 'Nelsinho'], ['Pintado', 'Toninho Cerezo', 'Müller', 'Raí'], ['Palhinha', 'Elivélton']], bench: ['Ronaldo', 'Leonardo', 'Sérgio'] },
      2005: { title: 'Campeão Mundial 2005', coach: 'Técnico: Paulo Autuori', formation: '3-5-2', context: 'Libertadores e Mundial no mesmo ano.', rows: [['Rogério Ceni'], ['Fabão', 'Edcarlos', 'Alex Silva'], ['Cicinho', 'Mineiro', 'Josué', 'Júnior'], ['Danilo'], ['Amoroso', 'Aloísio']], bench: ['Richarlyson', 'Souza', 'Luís Fabiano'] }
    },
    stats: buildStats('São Paulo', [{ name: 'Serginho Chulapa', value: 242, detail: '1973–1982' }, { name: 'Gino Orlando', value: 233, detail: '1953–1962' }, { name: 'Luis Fabiano', value: 212, detail: '2001–2015' }, { name: 'Rogério Ceni', value: 131, detail: '1993–2015' }], [{ name: 'Raí', value: 96, detail: '1987–1998' }, { name: 'Kaká', value: 48, detail: '2001–2014' }, { name: 'Rogério Ceni', value: 41, detail: '1993–2015' }, { name: 'Danilo', value: 37, detail: '2004–2006' }], [{ name: 'Rogério Ceni', value: 1237, detail: 'Goleiro · 1993–2015' }, { name: 'Valdir Peres', value: 617, detail: 'Goleiro · 1973–1984' }, { name: 'Nelsinho', value: 512, detail: 'Lateral · 1970–1980' }, { name: 'Müller', value: 386, detail: 'Atacante · 1984–1996' }], [{ name: 'Rogério Ceni', value: 51, detail: '1993–2015' }, { name: 'Zetti', value: 18, detail: '1990–1996' }, { name: 'Waldir Peres', value: 15, detail: '1973–1984' }, { name: 'Sérgio', value: 8, detail: '1990–1997' }])
  },

  vasco: {
    name: 'Club de Regatas Vasco da Gama', shortName: 'VASCO', founded: 'Desde 1898', crest: 'https://crests.football-data.org/1780.png',
    theme: 'club--vasco', heroAccent: 'Vasco', heroLines: ['Vasco', 'da Gama'],
    subtitle: 'A história da Cruz de Malta,<br>um clube pioneiro, popular e imortal.',
    heroStats: [{ target: 4, label: 'Brasileiros' }, { target: 1, label: 'Libertadores' }, { target: 1, label: 'Copa do Brasil' }, { target: 15000000, label: 'Torcedores no Brasil' }],
    timelineIntro: 'Uma trajetória de pioneirismo, inclusão, craques e grandes conquistas no futebol brasileiro.',
    idolsIntro: 'Ídolos que transformaram São Januário em um dos palcos mais tradicionais do país.',
    momentsIntro: 'As camisas, viradas e conquistas que atravessaram gerações vascaínas.',
    quote: '“Ser vascaíno é ter a Cruz de Malta<br>como símbolo de coragem e resistência.”',
    timeline: [
      { year: '1898', title: 'Fundação', text: 'O clube nasce no Rio de Janeiro como uma agremiação dedicada ao remo e logo constrói uma das identidades mais fortes do esporte brasileiro.' },
      { year: '1923', title: 'Resposta histórica', text: 'Com jogadores negros e operários, o Vasco conquista o Campeonato Carioca e desafia o elitismo que marcava o futebol da época.' },
      { year: '1948', title: 'Campeão sul-americano', text: 'O Expresso da Vitória conquista o primeiro Campeonato Sul-Americano de Clubes, vencendo o River Plate na decisão.' },
      { year: '1997', title: 'Campeão Brasileiro', text: 'Edmundo lidera uma campanha histórica e o Vasco conquista seu terceiro Campeonato Brasileiro.' },
      { year: '1998', title: 'Libertadores centenária', text: 'No ano do centenário, o Vasco vence o Barcelona de Guayaquil e conquista a Copa Libertadores da América.' },
      { year: '2000', title: 'Copa Mercosul', text: 'Em uma virada lendária contra o Palmeiras, o Vasco conquista a Mercosul em uma das finais mais emocionantes do futebol brasileiro.' }
    ],
    titles: [
      { count: 4, name: 'Campeonato Brasileiro', years: '1974 · 1989 · 1997 · 2000' },
      { count: 24, name: 'Campeonato Carioca', years: '1923 · 1924 · 1945 · 1998 · 2016 · 2024' },
      { count: 1, name: 'Copa Libertadores', years: '1998' },
      { count: 1, name: 'Copa do Brasil', years: '2011' },
      { count: 1, name: 'Copa Mercosul', years: '2000' },
      { count: 1, name: 'Campeonato Sul-Americano', years: '1948' }
    ],
    idols: [
      { name: 'Roberto Dinamite', position: 'Centroavante', period: '1971 – 1979 · 1980 – 1992', number: '10', games: 1110, goals: 708, quote: 'O Vasco é minha vida e São Januário é minha casa.', color: '#111820', initials: 'RD', badge: 'Maior ídolo', photo: 'https://www.gazetadigital.com.br/storage/webdisco/2023/01/08/1200x900/8f9e21e9faa0ec4bd867cb6036d920a6.jpg' },
      { name: 'Romário', position: 'Atacante', period: '1985 – 1988 · 2000 – 2002', number: '11', games: 410, goals: 326, quote: 'Em São Januário eu me sinto em casa.', color: '#17202a', initials: 'RO', badge: 'Baixinho', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg/500px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg', photoCredit: 'Rodrigo Viana/Senado Federal (CC BY 2.0)' },
      { name: 'Edmundo', position: 'Atacante', period: '1992 – 1995 · 1996 – 1997 · 1999 – 2000', number: '07', games: 241, goals: 138, quote: 'O Vasco me deu a chance de ser eterno.', color: '#101820', initials: 'ED', badge: 'Animal', photo: 'https://cdn.jornaldebrasilia.com.br/wp-content/uploads/2024/10/13103334/edmundo.jpeg' },
      { name: 'Juninho Pernambucano', position: 'Meia', period: '1995 – 2001 · 2013', number: '08', games: 295, goals: 75, quote: 'A camisa do Vasco tem uma força diferente.', color: '#1a2028', initials: 'JP', badge: 'Reizinho da Colina', photo: 'https://vascaino.net/wp-content/uploads/2021/05/show_1.jpg' },
      { name: 'Barbosa', position: 'Goleiro', period: '1945 – 1955 · 1958 – 1960', number: '01', games: 485, goals: 0, secondaryStat: { value: 27, label: 'pênaltis def.' }, quote: 'O Vasco foi a maior paixão da minha carreira.', color: '#20242a', initials: 'BA', badge: 'Expresso da Vitória' },
      { name: 'Bebeto', position: 'Atacante', period: '1989 – 1992', number: '07', games: 123, goals: 54, quote: 'Foi no Vasco que vivi anos inesquecíveis.', color: '#18232c', initials: 'BE', badge: 'Artilheiro da Colina' }
    ],
    carousel: [
      { img: img.football[0], year: '1948', title: 'Expresso da Vitória', caption: 'O Vasco vence o River Plate e conquista o primeiro grande título continental.' },
      { img: img.football[1], year: '1997', title: 'Edmundo em estado de graça', caption: 'O Animal conduz o Vasco ao título brasileiro com uma campanha histórica.' },
      { img: img.football[2], year: '1998', title: 'A Libertadores do centenário', caption: 'A Cruz de Malta conquista a América no ano em que completa cem anos.' },
      { img: img.football[3], year: '2000', title: 'A virada da Mercosul', caption: 'Uma reação inesquecível contra o Palmeiras entra para a história vascaína.' }
    ],
    lineups: {
      1948: { title: 'Campeão Sul-Americano 1948', coach: 'Técnico: Flávio Costa', formation: '2-3-5', context: 'O Expresso da Vitória vence o River Plate no Chile.', rows: [['Barbosa'], ['Ely', 'Augusto'], ['Maneca', 'Danilo', 'Jorge'], ['Djalma', 'Friaça', 'Chico', 'Ademir', 'Moisés']], bench: ['Wilson', 'Lelé', 'Ipojucan'] },
      1998: { title: 'Campeão da Libertadores 1998', coach: 'Técnico: Antônio Lopes', formation: '4-4-2', context: 'O título continental no ano do centenário.', rows: [['Carlos Germano'], ['Vágner', 'Mauro Galvão', 'Odvan', 'Felipe'], ['Luisinho', 'Nasa', 'Juninho', 'Ramón'], ['Donizete', 'Luizão']], bench: ['Pedrinho', 'Edmundo'] }
    },
    stats: buildStats('Vasco', [{ name: 'Roberto Dinamite', value: 708, detail: '1971–1992' }, { name: 'Romário', value: 326, detail: '1985–2002' }, { name: 'Ademir de Menezes', value: 301, detail: '1942–1945' }, { name: 'Edmundo', value: 138, detail: '1992–2000' }], [{ name: 'Juninho Pernambucano', value: 82, detail: '1995–2013' }, { name: 'Pedrinho', value: 65, detail: '1995–2008' }, { name: 'Romário', value: 54, detail: '1985–2002' }, { name: 'Felipe', value: 49, detail: '1996–2012' }], [{ name: 'Roberto Dinamite', value: 1110, detail: 'Atacante · 1971–1992' }, { name: 'Barbosa', value: 485, detail: 'Goleiro · 1945–1960' }, { name: 'Romário', value: 410, detail: 'Atacante · 1985–2002' }, { name: 'Mauro Galvão', value: 397, detail: 'Zagueiro · 1987–2000' }], [{ name: 'Carlos Germano', value: 32, detail: '1991–2000' }, { name: 'Barbosa', value: 27, detail: '1945–1960' }, { name: 'Fernando Prass', value: 19, detail: '2009–2012' }, { name: 'Mazaropi', value: 14, detail: '1970–1984' }])
  },

  flamengo: {
    name: 'Clube de Regatas do Flamengo', shortName: 'FLA', founded: 'Desde 1895', crest: 'https://crests.football-data.org/1783.png',
    theme: 'club--flamengo', heroAccent: 'Flamengo', heroLines: ['Clube', 'Flamengo'],
    subtitle: 'A história do Rubro-Negro,<br>uma paixão que move multidões pelo Brasil.',
    heroStats: [{ target: 8, label: 'Brasileiros' }, { target: 3, label: 'Libertadores' }, { target: 5, label: 'Copas do Brasil' }, { target: 42000000, label: 'Torcedores no Brasil' }],
    timelineIntro: 'Do remo ao futebol, uma história de títulos, ídolos e uma das maiores torcidas do mundo.',
    idolsIntro: 'Os craques que transformaram o vermelho e preto em uma paixão nacional.',
    momentsIntro: 'Jogos, finais e gerações que fizeram o Maracanã virar templo rubro-negro.',
    quote: '“Ser Flamengo é uma paixão<br>que não cabe em uma só vida.”',
    timeline: [
      { year: '1895', title: 'Fundação', text: 'O Clube de Regatas do Flamengo é fundado no Rio de Janeiro e constrói uma identidade popular que atravessa o esporte brasileiro.' },
      { year: '1912', title: 'O futebol rubro-negro', text: 'O futebol entra oficialmente na história do clube e começa a formar a tradição que levaria o Flamengo ao topo do país.' },
      { year: '1981', title: 'A geração de Zico', text: 'Com Zico, Júnior, Nunes e Adílio, o Flamengo conquista a Libertadores e o Mundial em uma temporada inesquecível.' },
      { year: '1987', title: 'Campeão Brasileiro', text: 'A geração de Zico conquista mais um título nacional e consolida o Flamengo como potência do futebol brasileiro.' },
      { year: '2019', title: 'A dupla coroa', text: 'Com Jorge Jesus, Gabigol e Bruno Henrique, o Flamengo vence a Libertadores e o Brasileirão em um fim de temporada histórico.' },
      { year: '2022', title: 'Tricampeão da América', text: 'O Rubro-Negro vence o Athletico-PR em Guayaquil e conquista sua terceira Libertadores.' }
    ],
    titles: [
      { count: 8, name: 'Campeonato Brasileiro', years: '1980 · 1982 · 1983 · 1987 · 1992 · 2009 · 2019 · 2020' },
      { count: 39, name: 'Campeonato Carioca', years: '1914 · 1920 · 1978 · 2000 · 2014 · 2019 · 2024' },
      { count: 3, name: 'Copa Libertadores', years: '1981 · 2019 · 2022' },
      { count: 5, name: 'Copa do Brasil', years: '1990 · 2006 · 2013 · 2022 · 2024' },
      { count: 1, name: 'Mundial de Clubes', years: '1981' },
      { count: 2, name: 'Supercopa Libertadores', years: '1991 · 2020' }
    ],
    idols: [
      { name: 'Zico', position: 'Meia-atacante', period: '1971 – 1983 · 1985 – 1989', number: '10', games: 732, goals: 508, quote: 'O Flamengo é a minha vida.', color: '#8c1019', initials: 'ZI', badge: 'Galinho de Quintino', photo: 'https://cdn-img.staticzz.com/img/planteis/new/27/97/12797_zico_20240519215736.jpg' },
      { name: 'Gabigol', position: 'Centroavante', period: '2019 – 2024', number: '09', games: 305, goals: 161, quote: 'Hoje tem gol do Gabigol.', color: '#71131b', initials: 'GB', badge: 'Herói de 2019', photo: 'https://static1.purepeople.com.br/articles/5/35/87/65/%40/4110001-gabigol-tem-recebido-diversas-homenagens-580x0-2.jpg' },
      { name: 'Bruno Henrique', position: 'Atacante', period: '2019 – atual', number: '27', games: 260, goals: 96, quote: 'O Flamengo me deu uma história para contar.', color: '#5c1119', initials: 'BH', badge: 'Raio Rubro-Negro', photo: 'https://www.ogol.com.br/img/planteis/new/34/72/14253472_bruno_henrique_20250616144801.jpg' },
      { name: 'Júnior', position: 'Lateral-esquerdo', period: '1974 – 1984 · 1989 – 1993', number: '05', games: 876, goals: 77, quote: 'O Flamengo joga com a alma da torcida.', color: '#53131a', initials: 'JU', badge: 'Maestro da lateral' },
      { name: 'Adriano', position: 'Centroavante', period: '2000 – 2001 · 2009 – 2010', number: '10', games: 94, goals: 46, quote: 'O Maracanã sempre foi diferente para mim.', color: '#76131a', initials: 'AD', badge: 'Imperador' },
      { name: 'Petkovic', position: 'Meia', period: '2000 – 2002 · 2009 – 2011', number: '10', games: 198, goals: 57, quote: 'A camisa do Flamengo tem uma energia única.', color: '#4b151b', initials: 'PE', badge: 'Maestro sérvio' }
    ],
    carousel: [
      { img: img.football[0], year: '1981', title: 'O mundo é rubro-negro', caption: 'Zico e sua geração vencem o Liverpool e conquistam o Mundial em Tóquio.' },
      { img: img.football[1], year: '2019', title: 'A noite de Lima', caption: 'Dois gols de Gabigol viram a final e dão ao Flamengo sua segunda Libertadores.' },
      { img: img.football[2], year: '2019', title: 'Campeão brasileiro', caption: 'A torcida celebra uma campanha dominante e uma das equipes mais marcantes do século.' },
      { img: img.football[3], year: '2022', title: 'Tricampeão da América', caption: 'Pedro e companhia vencem o Athletico-PR e levantam mais uma taça continental.' }
    ],
    lineups: {
      1981: { title: 'Campeão Mundial 1981', coach: 'Técnico: Paulo César Carpegiani', formation: '4-2-3-1', context: 'A geração de Zico conquista a América e o mundo.', rows: [['Raul'], ['Leandro', 'Marinho', 'Mozer', 'Júnior'], ['Andrade', 'Adílio'], ['Tita', 'Zico', 'Lico'], ['Nunes']], bench: ['Cantarele', 'Vítor', 'Chiquinho'] },
      2019: { title: 'Campeão da Libertadores 2019', coach: 'Técnico: Jorge Jesus', formation: '4-4-2', context: 'A virada histórica em Lima e a segunda Libertadores.', rows: [['Diego Alves'], ['Rafinha', 'Pablo Marí', 'Rodrigo Caio', 'Filipe Luís'], ['Gerson', 'Arão', 'Everton Ribeiro', 'Bruno Henrique'], ['Gabigol', 'De Arrascaeta']], bench: ['Diego', 'Vitinho', 'Reinier'] }
    },
    stats: buildStats('Flamengo', [{ name: 'Zico', value: 508, detail: '1971–1989' }, { name: 'Dida', value: 264, detail: '1954–1963' }, { name: 'Henrique', value: 216, detail: '1954–1963' }, { name: 'Gabigol', value: 161, detail: '2019–2024' }], [{ name: 'Zico', value: 245, detail: '1971–1989' }, { name: 'Júnior', value: 141, detail: '1974–1993' }, { name: 'Arrascaeta', value: 89, detail: '2019–atual' }, { name: 'Everton Ribeiro', value: 75, detail: '2017–2023' }], [{ name: 'Júnior', value: 876, detail: 'Lateral · 1974–1993' }, { name: 'Zico', value: 732, detail: 'Meia · 1971–1989' }, { name: 'Adílio', value: 617, detail: 'Meia · 1975–1987' }, { name: 'Andrade', value: 569, detail: 'Volante · 1976–1988' }], [{ name: 'Diego Alves', value: 20, detail: '2017–2022' }, { name: 'Bruno', value: 16, detail: '2006–2012' }, { name: 'Raul', value: 13, detail: '1972–1983' }, { name: 'Cantarele', value: 11, detail: '1973–1983' }])
  }
};
