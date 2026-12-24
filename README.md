# Brasileirão 2026 — Tabela e História dos Clubes

Projeto web educacional que combina o acompanhamento do Brasileirão Série A com páginas históricas e interativas dos clubes. A aplicação começou como uma página sobre o Corinthians e evoluiu para uma experiência voltada aos times do campeonato, com tabela, estatísticas, partidas e conteúdo histórico.

## Funcionalidades

### Página principal — `index.html`

A página inicial funciona como um painel do Brasileirão:

- classificação dos clubes com posição, pontos, vitórias, saldo de gols e forma recente;
- escudos oficiais e identificação visual das zonas de Libertadores, Sul-Americana e rebaixamento;
- links para as páginas históricas dos clubes que já possuem conteúdo detalhado;
- artilharia e líderes de assistências;
- melhores ataques e defesas;
- últimos resultados e próximos jogos;
- layout responsivo para desktop, tablet e celular.

### Páginas históricas dos clubes

Atualmente o projeto possui páginas para os clubes abaixo, todas na pasta `clubes/`:

- `clubes/corinthians.html` — história do Sport Club Corinthians Paulista;
- `clubes/cruzeiro.html` — história do Cruzeiro Esporte Clube;
- `clubes/sao-paulo.html` — história do São Paulo Futebol Clube;
- `clubes/vasco.html` — história do Club de Regatas Vasco da Gama;
- `clubes/flamengo.html` — história do Clube de Regatas do Flamengo.

Cada página de clube apresenta:

- hero inicial com identidade visual, escudo e chamada principal;
- contador de títulos e estatísticas marcantes;
- linha do tempo com acontecimentos históricos;
- seção de lendas e ídolos, com fotos, números, períodos e frases;
- principais conquistas;
- carrossel de grandes momentos;
- citação temática e rodapé;
- menu flutuante com escalações históricas e estatísticas do clube.

As páginas têm temas visuais próprios, respeitando as cores de cada clube. Todas compartilham o mesmo código: cada arquivo HTML é só uma casca com `<div id="clubApp" data-club="<slug>">`, e o `js/club-page.js` monta a página a partir dos dados do clube em `data/clubs/<slug>.js`.

As páginas de São Paulo, Vasco e Flamengo estão na versão 1 (v1). Elas já possuem a estrutura e as funcionalidades principais, mas ainda receberão atualizações de textos, fotos, estatísticas e escalações históricas.

## Dados e atualização

Os dados da tabela, estatísticas e partidas ficam em arquivos locais da pasta `data/`, gerados a partir da API do [football-data.org](https://www.football-data.org/). O site não chama a API pelo navegador: assim a chave de acesso nunca fica exposta.

### Atualização automática

O workflow [`.github/workflows/update-data.yml`](.github/workflows/update-data.yml) roda todo dia às 03:00 (horário de Brasília). Ele busca os dados, faz um commit quando algo mudou e pede a republicação do site. Para funcionar, a chave precisa estar cadastrada no GitHub:

1. No repositório, abra **Settings → Secrets and variables → Actions**.
2. Clique em **New repository secret**, use o nome `FOOTBALL_DATA_API_KEY` e cole a chave.
3. Para testar na hora, abra **Actions → Atualizar dados do Brasileirão → Run workflow**.

Como o robô faz commits na `main`, rode `git pull --rebase origin main` antes de enviar as suas alterações.

O GitHub desativa agendamentos de repositórios públicos depois de 60 dias sem nenhuma atividade (o que pode acontecer entre temporadas). Se isso ocorrer, reative o workflow na aba **Actions**.

### Atualização manual

Para sincronizar os dados no seu computador:

1. Crie uma conta gratuita na football-data.org e copie a sua chave.
2. Copie o arquivo `.env.example` para `.env` e preencha `FOOTBALL_DATA_API_KEY` com a chave. O `.env` não é enviado ao GitHub.
3. Rode (requer Node.js 22.9 ou mais recente):

```bash
npm run update-standings
```

O script atualiza:

- `data/standings.js` — classificação, escudos e forma (últimos 5 jogos);
- `data/league-data.js` — artilharia, assistências, ataques, defesas e partidas.

Os horários são sempre os de Brasília, e os arquivos só são regravados quando os dados mudam. A temporada vem da API, então o ano exibido no site acompanha a virada sozinho. Para forçar uma temporada, defina `FOOTBALL_DATA_SEASON` (ex.: `FOOTBALL_DATA_SEASON=2026`) no `.env`.

## Como adicionar um clube

1. Crie `data/clubs/<slug>.js` seguindo o formato `ClubData`, documentado em `data/clubs/index.js`. O `<slug>` deve ser igual ao `id` do clube em `data/clubs-meta.js` (ex.: `palmeiras`).
2. Acrescente o slug em `CLUB_SLUGS`, no mesmo `data/clubs/index.js`. A tabela e a central de jogos da home passam a linkar e destacar o clube automaticamente.
3. Crie `clubes/<slug>.html` copiando a casca de outro clube (ex.: `clubes/flamengo.html`): troque o `<title>`, o `data-club` e a classe do `<body>`.
4. Defina as cores em `styles/club-themes.css`. O caminho mais simples é usar o tema automático: `<body class="auto-theme club--<slug>">` e uma regra `.club--<slug>` com as variáveis `--black`, `--white`, `--surface`, `--accent`, `--accent2` e `--text-muted`.

Nos dados do clube, só `subtitle` e `quote` aceitam HTML (como `<br>` e `<em>`); os demais campos são exibidos como texto.

## Como executar

O projeto não possui etapa de build. Para executá-lo localmente, abra `index.html` com uma extensão como Live Server no VS Code ou use um servidor HTTP simples:

```bash
npx serve .
```

Depois, acesse o endereço informado pelo servidor no navegador.

## Testes e qualidade

Instale as ferramentas de desenvolvimento uma vez com `npm install`. Depois:

- `npm test` — testa os dados dos clubes: rankings em ordem decrescente, escalações com 11 titulares e formação compatível, nomes sem repetição, fontes e créditos preenchidos, fotos que existem em `assets/img/` e uma página em `clubes/` para cada clube do registro;
- `npm run lint` — ESLint no JavaScript;
- `npm run lint:html` — valida o HTML de `index.html`, `404.html` e das páginas em `clubes/`;
- `npm run check` — os três acima, na ordem;
- `npm run format` — formata o código com o Prettier (os dados em `data/clubs/` ficam de fora, porque são editados à mão).

O GitHub Actions roda o `npm test`, o lint e a validação de HTML a cada push na `main` e em cada pull request (`.github/workflows/ci.yml`).

## Acessibilidade, SEO e desempenho

- Dá para usar o site todo só com o teclado: foco visível em links e botões, link "Pular para o conteúdo" nas páginas dos clubes, menus com `aria-expanded`, e painéis de escalações e estatísticas que funcionam como diálogo (o foco fica preso no painel, o Esc fecha e o foco volta para onde estava).
- O carrossel tem botão de pausa e para quando o mouse ou o foco do teclado está nele. Com "reduzir movimento" ligado no sistema, ele começa parado e as animações de entrada são desligadas.
- Cada página tem `meta description`, Open Graph e favicon. Endereços que não existem caem na `404.html`.

Notas do Lighthouse 13.9.1 (celular simulado, servidor local, 24/12/2026):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Home (`index.html`) | 100 | 100 | 100 | 100 |
| Corinthians | 65 | 100 | 100 | 100 |
| Cruzeiro | 72 | 100 | 100 | 100 |
| Flamengo | 94 | 100 | 100 | 100 |
| São Paulo | 91 | 100 | 100 | 100 |
| Vasco | 86 | 100 | 100 | 100 |

A nota de desempenho das páginas de clube varia muito de uma rodada para outra: a mesma página já marcou de 65 a 94. Quase todo o tempo de bloqueio medido é a inicialização da GPU emulada do Chrome headless que o Lighthouse abre a cada teste, e aparece até com a página vazia.

## Estrutura do projeto

```text
.
├── index.html                 # Painel principal do Brasileirão
├── 404.html                   # Página de endereço não encontrado (GitHub Pages)
├── clubes/                    # Páginas históricas, uma por clube (corinthians.html, flamengo.html...)
├── assets/
│   ├── favicon.svg            # Ícone do site
│   └── img/                   # Fotos dos clubes, uma pasta por clube
├── data/
│   ├── clubs/                 # Conteúdo histórico, um arquivo por clube (+ index.js)
│   ├── clubs-meta.js          # Nomes e cores dos 20 clubes (usado pelo script)
│   ├── standings.js           # Classificação (gerado pelo script)
│   └── league-data.js         # Estatísticas e partidas (gerado pelo script)
├── js/
│   ├── club-page.js           # Monta qualquer página de clube
│   ├── main-home.js           # Ponto de entrada da home
│   ├── components/            # Componentes reutilizáveis da interface
│   ├── panels/                # Painéis de escalações e estatísticas
│   ├── services/              # Acesso aos dados da tabela
│   └── utils/                 # Funções auxiliares (ex.: escape de HTML)
├── scripts/                   # Scripts de sincronização
├── tests/                     # Testes dos dados e das funções auxiliares (npm test)
└── styles/                    # Estilos globais, home e temas dos clubes
```

## Tecnologias

- HTML5;
- CSS3, com layout responsivo e temas por página;
- JavaScript moderno com módulos ES;
- Node.js no script que sincroniza os dados com a API;
- Intersection Observer e animações CSS para a experiência de navegação.

## Objetivo

O projeto serve como prática de desenvolvimento front-end, organização de código, criação de interfaces responsivas e integração de dados esportivos. Também funciona como uma base para adicionar novas páginas históricas dos demais clubes do Brasileirão.

Este é um projeto educacional e não oficial dos clubes ou do campeonato.
