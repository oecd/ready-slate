import eslintReact from '@eslint-react/eslint-plugin';
import eslintJs from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

const eslintConfig = defineConfig([
  {
    ignores: ['.github/**', 'dist/**', 'node_modules/**'],
  },
  eslintJs.configs.recommended,
  {
    files: ['src/**'],
    extends: [eslintReact.configs['recommended']],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'no-console': [
        'error',
        {
          allow: ['error'],
        },
      ],
    },
  },
  eslintPluginPrettierRecommended,
]);

export default eslintConfig;
