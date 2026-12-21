/**
 * @fileoverview Utilitários para montar HTML com segurança.
 */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/**
 * Escapa um valor para ser inserido em HTML (conteúdo ou atributo entre aspas).
 * Use em todo texto que vem dos dados, para que um "<" ou uma aspa no conteúdo
 * não quebre a página nem vire código. Campos que aceitam HTML de propósito
 * (subtitle e quote dos clubes) não passam por aqui.
 *
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ESCAPES[ch]);
}
