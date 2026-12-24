// Configuração do ESLint (npm run lint). Só regras que pegam erros de código;
// a formatação fica com o Prettier (npm run format).
import js from '@eslint/js';
import globals from 'globals';

export default [
  // Pastas de dependências e de ferramentas do editor (fora do git).
  { ignores: ['node_modules/', '.vscode/', '.github/modernize/'] },
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    linterOptions: { reportUnusedDisableDirectives: 'error' }
  },
  // Código que roda no navegador.
  { files: ['js/**/*.js', 'data/**/*.js'], languageOptions: { globals: globals.browser } },
  // Scripts, testes e configurações rodam no Node.
  { files: ['scripts/**', 'tests/**', '*.config.js'], languageOptions: { globals: globals.node } }
];
