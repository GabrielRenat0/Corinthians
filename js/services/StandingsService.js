/**
 * @class StandingsService
 * @classdesc Fornece os dados da tabela do Brasileirão Série A.
 *
 * Os dados vêm de data/standings.js, gerado pelo script
 * `npm run update-standings` (que consulta a API football-data.org no Node).
 * O navegador não chama a API diretamente: ela só libera CORS para
 * http://localhost e exigiria expor a chave de acesso no site.
 */

import { standingsData } from '../../data/standings.js';

export class StandingsService {

  /**
   * Retorna os dados da tabela.
   * Mantido assíncrono para que a fonte possa mudar sem alterar quem consome.
   *
   * @returns {Promise<Object>}
   */
  async fetch() {
    return standingsData;
  }

  /**
   * Ordena os times pelo critério oficial da CBF:
   * pontos → vitórias → saldo de gols → gols marcados
   */
  sort(teams) {
    return [...teams].sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.won    !== a.won)    return b.won    - a.won;
      const sgA = a.gf - a.ga, sgB = b.gf - b.ga;
      if (sgB !== sgA) return sgB - sgA;
      return b.gf - a.gf;
    });
  }
}
