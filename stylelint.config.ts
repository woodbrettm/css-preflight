import type { Config } from 'stylelint';

const config: Config = {
  extends: ['stylelint-config-standard', 'stylelint-config-modern'],
  plugins: ['stylelint-plugin-use-baseline'],
  ignoreFiles: ['**/preflight.css', '**/preflight-fonts.css'],
  rules: {
    'plugin/use-baseline': [true, { severity: 'error' }],
  },
};

export default config;
