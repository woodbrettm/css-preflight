import type { UserConfig } from '@commitlint/types';

/*
  This commitlint config is used to lint PR titles
  See .github/workflows/ci_lint-pr-title.yaml
*/

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
    'scope-enum': [
      2,
      'always',
      [
        // Dependency version bumps (e.g. Dependabot)
        'deps',

        // Commits made during the release process
        // (e.g. Changesets version)
        'release',
      ],
    ],
  },
};

export default config;
