/**
 * @fileoverview Créditos das fotos: linha curta no slide e lista no rodapé.
 */

import { escapeHtml } from './html.js';

/**
 * Link do texto da licença Creative Commons, em português.
 * Aceita "CC BY 2.0", "CC BY-SA 3.0", "CC BY 3.0 br" e "CC0"; outras licenças
 * (ex.: "Domínio público") ficam sem link.
 * @param {string} license
 * @returns {string} URL ou ''
 */
export function licenseUrl(license = '') {
  if (/^CC0$/i.test(license)) {
    return 'https://creativecommons.org/publicdomain/zero/1.0/deed.pt-br';
  }
  const match = license.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/i);
  if (!match) return '';
  const [, kind, version, port] = match;
  const path = [kind.toLowerCase(), version, port?.toLowerCase()].filter(Boolean).join('/');
  return `https://creativecommons.org/licenses/${path}/deed.pt-br`;
}

/**
 * Texto do crédito, sem links (para o slide do carrossel).
 * @param {import('../../data/clubs/index.js').ImageCredit} credit
 * @returns {string} HTML escapado
 */
export function creditText(credit) {
  return 'Foto: ' + escapeHtml(credit.author) + ' · ' + escapeHtml(credit.license);
}

/**
 * Item da lista do rodapé: assunto com link para o arquivo, autor e licença.
 * @param {string} subject - O que a foto ilustra (ex.: nome do ídolo)
 * @param {import('../../data/clubs/index.js').ImageCredit} credit
 * @returns {string} HTML escapado
 */
function creditItem(subject, credit) {
  const link = (href, text) => href
    ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${text}</a>`
    : text;
  return `<li>${link(credit.url, escapeHtml(subject))} — ${escapeHtml(credit.author)} · ${link(licenseUrl(credit.license), escapeHtml(credit.license))}</li>`;
}

/**
 * Seção "Créditos das imagens" do rodapé, com as fotos que têm crédito.
 * Sem nenhum crédito cadastrado, não gera nada.
 * @param {import('../../data/clubs/index.js').ClubData} data
 * @returns {string} HTML
 */
export function renderImageCredits(data) {
  const groups = [
    ['Ídolos', (data.idols || [])
      .filter(idol => idol.photoCredit)
      .map(idol => creditItem(idol.name, idol.photoCredit))],
    ['Grandes momentos', (data.carousel || [])
      .filter(slide => slide.credit)
      .map(slide => creditItem(`${slide.year} · ${slide.title}`, slide.credit))],
  ].filter(([, items]) => items.length > 0);

  if (groups.length === 0) return '';

  return `
      <details class="footer__credits">
        <summary>Créditos das imagens</summary>
        <p class="footer__credits-note">Fotos com licença livre, a maioria do Wikimedia Commons, redimensionadas (algumas recortadas) e convertidas para WebP. Cada link leva ao arquivo original.</p>
        ${groups.map(([label, items]) => `
        <p class="footer__credits-group">${label}</p>
        <ul class="footer__credits-list">${items.join('')}</ul>`).join('')}
      </details>`;
}
