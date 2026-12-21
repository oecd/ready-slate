import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  eslintConfigPrettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '.github/**']),
  {
    rules: {
      '@next/next/no-img-element': 'off',
      'no-console': [
        'error',
        {
          allow: ['error'],
        },
      ],
      'no-nested-ternary': 'error',
    },
  },
]);

export default eslintConfig;
