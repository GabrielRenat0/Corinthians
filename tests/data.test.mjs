/**
 * @fileoverview Testes dos dados dos clubes (data/clubs/*.js) e das páginas em clubes/.
 * Rodam com o test runner nativo do Node, sem instalar nada: npm test.
 *
 * O objetivo é pegar erros de conteúdo antes que cheguem ao site: ranking fora de
 * ordem, escalação com jogador a mais ou repetido, foto que não existe, crédito ou
 * fonte faltando, página sem clube no registro (e vice-versa).
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { CLUB_SLUGS } from '../data/clubs/index.js';
import { CLUB_META } from '../data/clubs-meta.js';

const ROOT = new URL('../', import.meta.url);
const read = rel => readFileSync(new URL(rel, ROOT), 'utf8');
const exists = rel => existsSync(new URL(rel, ROOT));
const isUrl = value => /^https?:\/\//.test(value);

/** Clubes carregados direto dos arquivos, sem passar pelo loadClub (que troca os caminhos por URL). */
const clubs = await Promise.all(
  CLUB_SLUGS.map(async slug => ({ slug, data: (await import(`../data/clubs/${slug}.js`)).default }))
);

/** Confere um crédito de imagem: autor, licença e link para o arquivo original. */
function assertCredit(credit, where) {
  assert.ok(credit, `${where}: foto local sem crédito`);
  for (const field of ['author', 'license', 'url']) {
    assert.ok(credit[field], `${where}: crédito sem "${field}"`);
  }
  assert.ok(isUrl(credit.url), `${where}: o link do crédito deveria ser uma URL (${credit.url})`);
}

/** Confere uma fonte ({ name, url }) de escalação ou ranking. */
function assertSource(source, where) {
  assert.ok(source?.name && source?.url, `${where}: sem fonte (source.name e source.url)`);
  assert.ok(isUrl(source.url), `${where}: a fonte deveria ser uma URL (${source.url})`);
}

describe('registro de clubes e páginas', () => {
  const pages = readdirSync(new URL('clubes/', ROOT)).filter(file => file.endsWith('.html'));

  test('cada clube do registro tem sua página em clubes/', () => {
    for (const slug of CLUB_SLUGS) {
      assert.ok(pages.includes(`${slug}.html`), `falta clubes/${slug}.html`);
    }
  });

  test('cada página em clubes/ está no registro', () => {
    for (const page of pages) {
      const slug = page.replace(/\.html$/, '');
      assert.ok(CLUB_SLUGS.includes(slug), `clubes/${page} não está em CLUB_SLUGS (data/clubs/index.js)`);
    }
  });

  test('cada página aponta para o próprio clube e para os arquivos da raiz', () => {
    for (const slug of CLUB_SLUGS) {
      const html = read(`clubes/${slug}.html`);
      assert.match(html, new RegExp(`data-club="${slug}"`), `clubes/${slug}.html: data-club deveria ser "${slug}"`);
      assert.match(
        html,
        new RegExp(`class="[^"]*club--${slug}`),
        `clubes/${slug}.html: falta a classe club--${slug} no <body>`
      );
      assert.match(html, /src="\.\.\/js\/club-page\.js"/, `clubes/${slug}.html: deveria carregar ../js/club-page.js`);
      assert.match(
        html,
        /href="\.\.\/index\.html"/,
        `clubes/${slug}.html: o botão de voltar deveria ir para ../index.html`
      );
      assert.ok(
        html.includes(`<link rel="modulepreload" href="../data/clubs/${slug}.js" />`),
        `clubes/${slug}.html: falta o modulepreload de ../data/clubs/${slug}.js`
      );
      assert.ok(html.includes('<meta name="description"'), `clubes/${slug}.html: falta a meta description`);
    }
  });

  test('cada slug existe em data/clubs-meta.js, para a tabela da home criar o link', () => {
    const ids = Object.values(CLUB_META).map(meta => meta.id);
    for (const slug of CLUB_SLUGS) {
      assert.ok(ids.includes(slug), `"${slug}" não é o id de nenhum clube em data/clubs-meta.js`);
    }
  });
});

for (const { slug, data } of clubs) {
  describe(`clube: ${slug}`, () => {
    test('campos principais preenchidos', () => {
      for (const field of ['name', 'shortName', 'founded', 'crest', 'theme', 'subtitle', 'quote']) {
        assert.ok(data[field], `falta "${field}"`);
      }
      assert.equal(data.theme, `club--${slug}`, 'theme deveria ser club--<slug>');
      // Com autoTheme, as cores vêm das variáveis definidas em .club--<slug> (o Corinthians usa as cores padrão).
      if (data.autoTheme) {
        assert.ok(
          read('styles/club-themes.css').includes(`.club--${slug} {`),
          `falta o tema .club--${slug} em styles/club-themes.css`
        );
      }
      for (const list of ['heroStats', 'timeline', 'titles', 'idols', 'carousel']) {
        assert.ok(Array.isArray(data[list]) && data[list].length > 0, `"${list}" vazio`);
      }
    });

    test('rankings em ordem decrescente e com fonte', () => {
      for (const [key, category] of Object.entries(data.stats)) {
        const where = `stats.${key}`;
        assert.ok(category.items.length > 0, `${where}: sem itens`);
        category.items.forEach((item, i) => {
          assert.ok(item.name, `${where}[${i}]: sem nome`);
          assert.equal(typeof item.value, 'number', `${where}[${i}] (${item.name}): valor não é número`);
          if (i > 0) {
            const prev = category.items[i - 1];
            assert.ok(
              prev.value >= item.value,
              `${where}: fora de ordem — ${prev.name} (${prev.value}) vem antes de ${item.name} (${item.value})`
            );
          }
        });
        assertSource(category.source, where);
      }
    });

    test('escalações com 11 titulares, formação compatível, sem nome repetido e com fonte', () => {
      const years = Object.keys(data.lineups);
      assert.ok(years.length > 0, 'sem escalações');
      if (data.featuredLineup !== undefined) {
        assert.ok(
          years.includes(String(data.featuredLineup)),
          `featuredLineup ${data.featuredLineup} não tem escalação`
        );
      }
      for (const [year, lineup] of Object.entries(data.lineups)) {
        const where = `escalação de ${year}`;
        const starters = lineup.rows.flat();
        assert.equal(starters.length, 11, `${where}: ${starters.length} titulares`);
        assert.equal(lineup.rows[0].length, 1, `${where}: a primeira linha deveria ser só o goleiro`);

        // "4-3-3", "4-2-3-1" ou "2-3-5 (escrita da época)": os números somam os 10 jogadores de linha.
        const formation = lineup.formation.match(/^\d+(?:-\d+)+/);
        assert.ok(formation, `${where}: formação "${lineup.formation}" não está no formato 4-3-3`);
        const outfield = formation[0].split('-').reduce((sum, n) => sum + Number(n), 0);
        assert.equal(outfield, 10, `${where}: a formação ${formation[0]} soma ${outfield}, e não 10`);

        const names = [...starters, ...(lineup.subs ?? [])];
        const repeated = names.filter((name, i) => names.indexOf(name) !== i);
        assert.deepEqual(repeated, [], `${where}: nome repetido entre titulares e banco`);
        assertSource(lineup.source, where);
      }
    });

    test('ídolos com nome, período e foto ou iniciais; foto local existe e tem crédito', () => {
      data.idols.forEach((idol, i) => {
        const where = `ídolo ${idol.name || i}`;
        assert.ok(idol.name, `ídolo ${i}: sem nome`);
        assert.ok(idol.period, `${where}: sem período`);
        assert.ok(idol.photo || idol.initials, `${where}: sem foto e sem iniciais`);
        assert.ok(idol.initials, `${where}: sem iniciais (usadas se a foto não carregar)`);
        if (idol.photo && !isUrl(idol.photo)) {
          assert.ok(exists(idol.photo), `${where}: a foto ${idol.photo} não existe`);
          assertCredit(idol.photoCredit, where);
        }
      });
    });

    test('slides do carrossel completos; imagem local existe e tem crédito', () => {
      data.carousel.forEach((slide, i) => {
        const where = `slide ${slide.year || i}`;
        for (const field of ['img', 'year', 'title', 'caption']) {
          assert.ok(slide[field], `${where}: falta "${field}"`);
        }
        if (!isUrl(slide.img)) {
          assert.ok(exists(slide.img), `${where}: a imagem ${slide.img} não existe`);
          assertCredit(slide.credit, where);
          assert.ok(slide.alt, `${where}: imagem local sem texto alternativo (alt)`);
        }
      });
    });
  });
}

test('toda imagem em assets/img/ é usada por algum clube', () => {
  const used = new Set(
    clubs.flatMap(({ data }) => [...data.idols.map(idol => idol.photo), ...data.carousel.map(slide => slide.img)])
  );
  const dir = fileURLToPath(new URL('assets/img/', ROOT));
  const unused = readdirSync(dir, { recursive: true })
    .map(file => file.replaceAll('\\', '/'))
    .filter(file => /\.(webp|jpe?g|png|avif)$/i.test(file))
    .map(file => `assets/img/${file}`)
    .filter(file => !used.has(file));
  assert.deepEqual(unused, [], 'imagens que nenhum clube usa (apague ou use)');
});
