// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {type Config} from 'prettier';

const config: Config = {
  arrowParens: 'avoid',
  bracketSpacing: false,
  bracketSameLine: false,
  jsxSingleQuote: false,
  quoteProps: 'consistent',
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
  plugins: ['prettier-plugin-organize-imports'],
  overrides: [{files: '*.vue', options: {plugins: []}}],
};

export default config;
