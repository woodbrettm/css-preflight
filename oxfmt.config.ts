import type { OxfmtConfig } from 'oxfmt';
import { defineConfig } from 'oxfmt';

const configArg: OxfmtConfig = {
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

const configDefined: OxfmtConfig = defineConfig(configArg);

export default configDefined;
