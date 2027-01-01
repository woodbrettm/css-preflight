import type { OxlintConfig } from 'oxlint';

const config: OxlintConfig = {
  categories: { correctness: 'error' },
  env: { builtin: true },
  plugins: ['typescript', 'unicorn', 'oxc', 'import', 'react'],
};

export default config;
