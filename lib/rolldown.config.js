import babel from '@rolldown/plugin-babel';
import postcss from 'rollup-plugin-postcss';
import { esmExternalRequirePlugin } from 'rolldown/plugins';

export default [
  {
    input: './src/index.js',
    moduleTypes: { '.css': 'js' },
    external: [
      /^react(?:\/|$)/,
      /^react-dom(?:\/|$)/,
      /^@babel\/runtime(?:-corejs3)?(?:\/|$)/,
    ],
    output: {
      dir: 'dist/esm',
      format: 'esm',
      sourcemap: true,
      entryFileNames: () => 'index.js',
      minify: true,
    },
    plugins: [
      esmExternalRequirePlugin({
        external: [/^react(?:\/|$)/, /^react-dom(?:\/|$)/, /^@babel\/runtime/],
        skipDuplicateCheck: true,
      }),
      babel({
        presets: [
          ['@babel/preset-env', { modules: false }],
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
        plugins: [['@babel/plugin-transform-runtime', { corejs: 3 }]],
        exclude: [/node_modules/],
      }),
      postcss(),
    ],
  },
];
