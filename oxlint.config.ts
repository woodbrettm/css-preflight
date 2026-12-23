import type { OxlintConfig } from 'oxlint';
import { defineConfig } from 'oxlint';

const configArg: OxlintConfig = {
  categories: { correctness: 'error' },
  env: { builtin: true },
  plugins: ['typescript', 'unicorn', 'oxc', 'import', 'react'],
};

const definedConfig: OxlintConfig = defineConfig(configArg);

export default definedConfig;
