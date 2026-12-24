/**
 * @fileoverview Registro dos clubes que têm página histórica.
 *
 * Para adicionar um clube:
 *   1. crie data/clubs/<slug>.js seguindo o formato ClubData abaixo;
 *   2. acrescente o slug em CLUB_SLUGS;
 *   3. crie clubes/<slug>.html copiando a casca de outro clube (ex.: clubes/flamengo.html)
 *      e trocando o <title>, o data-club e a classe do <body>;
 *   4. defina as cores do tema .club--<slug> em styles/club-themes.css
 *      (com autoTheme: true, basta definir as variáveis de cor).
 *
 * O slug precisa ser igual ao "id" do clube em data/clubs-meta.js, para que a
 * tabela da home crie o link para a página automaticamente.
 */

/** Clubes com página, na ordem em que foram criados. */
export const CLUB_SLUGS = ['corinthians', 'cruzeiro', 'sao-paulo', 'vasco', 'flamengo'];

/** Raiz do site: este arquivo fica em data/clubs/, duas pastas abaixo dela. */
const SITE_ROOT = new URL('../../', import.meta.url);

/**
 * Transforma um caminho local, escrito a partir da raiz do site (ex.: "assets/img/vasco/x.webp"),
 * numa URL completa. Assim a foto carrega de qualquer pasta, e as páginas dos clubes ficam em
 * clubes/. URLs completas (https://...) não mudam.
 * @param {string} [path]
 * @returns {string|undefined}
 */
export function assetUrl(path) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return new URL(path, SITE_ROOT).href;
}

/**
 * Carrega os dados de um clube sob demanda (cada página só baixa o próprio clube),
 * já com as fotos dos ídolos e do carrossel em URL completa.
 * @param {string} slug
 * @returns {Promise<ClubData|null>}
 */
export async function loadClub(slug) {
  if (!CLUB_SLUGS.includes(slug)) return null;
  const { default: data } = await import(`./${slug}.js`);
  return {
    ...data,
    idols: data.idols.map(idol => (idol.photo ? { ...idol, photo: assetUrl(idol.photo) } : idol)),
    carousel: data.carousel.map(slide => ({ ...slide, img: assetUrl(slide.img) }))
  };
}

/**
 * @typedef {Object} ClubData
 * @property {string} name            - Nome oficial (rodapé, painéis, título da aba)
 * @property {string} shortName       - Sigla exibida na navbar
 * @property {string} founded         - Texto acima do título (ex.: "Desde 1910")
 * @property {string} crest           - URL do escudo
 * @property {string} theme           - Classe CSS do tema (ex.: "club--corinthians")
 * @property {boolean} [autoTheme]    - true: usa o tema gerado pelas variáveis de cor (.auto-theme)
 * @property {string[]} heroLines     - Linhas do título; a 2ª fica destacada
 * @property {string} subtitle        - Subtítulo do hero (aceita HTML, ex.: <br>)
 * @property {{target: number, label: string}[]} heroStats - Números animados da barra
 * @property {string} timelineIntro   - Texto abaixo de "A linha do tempo"
 * @property {string} idolsIntro      - Texto abaixo de "Lendas imortais"
 * @property {string} momentsIntro    - Texto abaixo de "Grandes momentos"
 * @property {string} quote           - Citação final (aceita HTML, ex.: <em>, <br>)
 * @property {number} [featuredLineup] - Ano aberto por padrão nas escalações (padrão: o mais recente)
 * @property {TimelineEntry[]} timeline
 * @property {TitleEntry[]} titles
 * @property {IdolEntry[]} idols
 * @property {SlideEntry[]} carousel
 * @property {Object<number, LineupEntry>} lineups - Escalações por ano
 * @property {Object<string, StatCategory>} stats  - Uma aba por categoria, na ordem escrita (ex.: scorers, assists, games, saves)
 *
 * @typedef {Object} TimelineEntry
 * @property {string} year
 * @property {string} title
 * @property {string} text
 *
 * @typedef {Object} TitleEntry
 * @property {number} count - Quantidade de títulos
 * @property {string} name  - Competição
 * @property {string} years - Anos de conquista
 *
 * @typedef {Object} IdolEntry
 * @property {string} name
 * @property {string} position
 * @property {string} period
 * @property {string} number   - Número da camisa
 * @property {number} games
 * @property {number} goals
 * @property {{value: number, label: string}} [secondaryStat] - Exibido quando goals = 0 (ex.: goleiros)
 * @property {string} [highlight]   - Destaque factual, exibido sem aspas (preferido)
 * @property {string} [quote]       - Citação real, entre aspas; só com quoteSource
 * @property {Source} [quoteSource] - De onde a citação foi tirada
 * @property {string} color    - Cor de fundo do card
 * @property {string} initials - Usadas quando não há foto
 * @property {string} badge    - Apelido/título
 * @property {string} [photo]            - Caminho a partir da raiz do site (assets/img/<clube>/...) ou URL
 * @property {ImageCredit} [photoCredit] - Listado em "Créditos das imagens", no rodapé
 *
 * @typedef {Object} SlideEntry
 * @property {string} img     - Caminho a partir da raiz do site (assets/img/<clube>/...) ou URL
 * @property {string} year
 * @property {string} title
 * @property {string} caption
 * @property {string} [alt]           - O que a foto mostra (texto alternativo e linha de crédito)
 * @property {ImageCredit} [credit]   - Exibido no slide e no rodapé
 *
 * @typedef {Object} ImageCredit
 * @property {string} author  - Autor ou acervo (ex.: "Tomofumi Kitano", "Arquivo Nacional")
 * @property {string} license - Ex.: "CC BY-SA 3.0", "CC BY 3.0 br", "CC0", "Domínio público"
 * @property {string} url     - Página do arquivo de origem (ex.: Wikimedia Commons)
 *
 * @typedef {Object} LineupEntry
 * @property {string} title
 * @property {string} coach
 * @property {string} formation
 * @property {string} context
 * @property {string[][]} rows - Linhas do goleiro ao ataque (índice 0 = goleiro)
 * @property {string[]} [subs]  - Quem entrou durante o jogo ("Entraram no jogo")
 * @property {string[]} [bench] - Banco de reservas completo, quando houver fonte
 * @property {Source} [source]
 *
 * @typedef {Object} StatCategory
 * @property {string} [tab] - Nome da aba (padrão: Artilheiros, Assistências, Jogos ou Pênaltis, pela chave)
 * @property {string} title
 * @property {string} subtitle
 * @property {string} unit
 * @property {string} icon
 * @property {{name: string, value: number, detail: string}[]} items
 * @property {Source} [source]
 *
 * @typedef {Object} Source
 * @property {string} name  - Nome exibido (ex.: "Wikipédia", "Lance!")
 * @property {string} [url] - Link para a página consultada
 */
