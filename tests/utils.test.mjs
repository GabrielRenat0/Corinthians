/**
 * @fileoverview Testes das funções auxiliares que montam HTML, créditos e caminhos de imagem.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';

import { escapeHtml } from '../js/utils/html.js';
import { licenseUrl, creditText } from '../js/utils/credits.js';
import { assetUrl } from '../data/clubs/index.js';

test('escapeHtml escapa os caracteres especiais do HTML', () => {
  assert.equal(
    escapeHtml(`<a href="x">Tom & 'Jerry'</a>`),
    '&lt;a href=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/a&gt;'
  );
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
  assert.equal(escapeHtml(42), '42');
});

test('licenseUrl gera o link da licença Creative Commons', () => {
  assert.equal(licenseUrl('CC BY-SA 4.0'), 'https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br');
  assert.equal(licenseUrl('CC BY 3.0 br'), 'https://creativecommons.org/licenses/by/3.0/br/deed.pt-br');
  assert.equal(licenseUrl('CC BY-SA 3.0 at'), 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.pt-br');
  assert.equal(licenseUrl('CC0'), 'https://creativecommons.org/publicdomain/zero/1.0/deed.pt-br');
  assert.equal(licenseUrl('Domínio público'), '');
  assert.equal(licenseUrl(), '');
});

test('creditText escapa autor e licença', () => {
  assert.equal(creditText({ author: 'A & B', license: 'CC0' }), 'Foto: A &amp; B · CC0');
});

test('assetUrl resolve caminhos locais a partir da raiz do site e mantém URLs completas', () => {
  const root = new URL('../', import.meta.url).href;
  assert.equal(assetUrl('assets/img/vasco/pinga.webp'), root + 'assets/img/vasco/pinga.webp');
  assert.equal(assetUrl('https://exemplo.com/foto.jpg'), 'https://exemplo.com/foto.jpg');
  assert.equal(assetUrl('//exemplo.com/foto.jpg'), '//exemplo.com/foto.jpg');
  assert.equal(assetUrl(''), '');
  assert.equal(assetUrl(undefined), undefined);
});
