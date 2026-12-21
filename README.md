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

Atualmente o projeto possui páginas para:

- `corinthians.html` — história do Sport Club Corinthians Paulista;
- `cruzeiro.html` — história do Cruzeiro Esporte Clube.
- `sao-paulo.html` — história do São Paulo Futebol Clube;
- `vasco.html` — história do Club de Regatas Vasco da Gama;
- `flamengo.html` — história do Clube de Regatas do Flamengo.

Cada página de clube apresenta:

- hero inicial com identidade visual, escudo e chamada principal;
- contador de títulos e estatísticas marcantes;
- linha do tempo com acontecimentos históricos;
- seção de lendas e ídolos, com fotos, números, períodos e frases;
- principais conquistas;
- carrossel de grandes momentos;
- citação temática e rodapé;
- menu flutuante com escalações históricas e estatísticas do clube.

As páginas têm temas visuais próprios, respeitando as cores de cada clube. As três páginas mais recentes compartilham uma base dinâmica em `js/club-page.js`, enquanto seus conteúdos ficam centralizados em `data/club-pages.js`.

As páginas de São Paulo, Vasco e Flamengo estão na versão 1 (v1). Elas já possuem a estrutura e as funcionalidades principais, mas ainda receberão atualizações de textos, fotos, estatísticas e escalações históricas.

## Dados e atualização

Os dados da tabela, estatísticas e partidas ficam em arquivos locais da pasta `data/`, gerados a partir da API do [football-data.org](https://www.football-data.org/). O site não chama a API pelo navegador: assim a chave de acesso nunca fica exposta.

Para sincronizar os dados:

1. Crie uma conta gratuita na football-data.org e copie a sua chave.
2. Copie o arquivo `.env.example` para `.env` e preencha `FOOTBALL_DATA_API_KEY` com a chave. O `.env` não é enviado ao GitHub.
3. Rode (requer Node.js 22.9 ou mais recente):

```bash
npm run update-standings
```

O script atualiza:

- `data/standings.js` — classificação e escudos;
- `data/league-data.js` — artilharia, assistências, ataques, defesas e partidas.

## Como executar

O projeto não possui etapa de build. Para executá-lo localmente, abra `index.html` com uma extensão como Live Server no VS Code ou use um servidor HTTP simples:

```bash
npx serve .
```

Depois, acesse o endereço informado pelo servidor no navegador.

## Estrutura do projeto

```text
.
├── index.html                 # Painel principal do Brasileirão
├── corinthians.html           # Página histórica do Corinthians
├── cruzeiro.html              # Página histórica do Cruzeiro
├── sao-paulo.html             # Página histórica do São Paulo
├── vasco.html                 # Página histórica do Vasco
├── flamengo.html              # Página histórica do Flamengo
├── data/                      # Dados da tabela, clubes e conteúdo histórico
├── js/
│   ├── components/            # Componentes reutilizáveis da interface
│   ├── panels/                # Painéis de escalações e estatísticas
│   └── services/              # Serviços de dados e integração com API
├── scripts/                   # Scripts de sincronização
└── styles/                    # Estilos globais, home e temas dos clubes
```

## Tecnologias

- HTML5;
- CSS3, com layout responsivo e temas por página;
- JavaScript moderno com módulos ES;
- `fetch` para integração com a API;
- Intersection Observer e animações CSS para a experiência de navegação.

## Objetivo

O projeto serve como prática de desenvolvimento front-end, organização de código, criação de interfaces responsivas e integração de dados esportivos. Também funciona como uma base para adicionar novas páginas históricas dos demais clubes do Brasileirão.

Este é um projeto educacional e não oficial dos clubes ou do campeonato.
