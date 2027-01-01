import type { OxfmtConfig } from 'oxfmt';

const config: OxfmtConfig = {
  arrowParens: 'always',
  bracketSpacing: true,
  embeddedLanguageFormatting: 'auto',
  endOfLine: 'lf',
  ignorePatterns: ['pnpm-lock.yaml'],
  insertFinalNewline: true,
  jsdoc: true,
  printWidth: 80,
  semi: true,
  singleQuote: true,
  sortImports: true,
  sortPackageJson: true,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
};

export default config;
