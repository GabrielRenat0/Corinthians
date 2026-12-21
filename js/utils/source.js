import { escapeHtml } from './html.js';

/**
 * Gera a linha "Fonte: ..." de um dado, com link quando houver URL http(s).
 * @param {{name: string, url?: string}|undefined} source
 * @param {string} className
 * @returns {string} HTML (vazio se não houver fonte)
 */
export function sourceHtml(source, className) {
  if (!source || !source.name) return '';
  const name = escapeHtml(source.name);
  const link = /^https?:\/\//.test(source.url || '')
    ? '<a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener noreferrer">' + name + '</a>'
    : name;
  return '<p class="' + className + '">Fonte: ' + link + '</p>';
}
