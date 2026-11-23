import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
import next from 'ultracite/oxlint/next';
import react from 'ultracite/oxlint/react';

export default defineConfig({
	env: core.env,
	extends: [core, react, next],
	ignorePatterns: core.ignorePatterns,
	overrides: [
		{
			// Tests exercise feature internals directly.
			files: ['test/**'],
			rules: {
				'no-restricted-imports': 'off',
			},
		},
		{
			// Each feature exposes a deliberate public API: `index.ts` for
			// isomorphic code (components, schemas, pure helpers) and `server.ts` for
			// server-only loaders. These two entry points are the barrels.
			files: ['src/features/*/index.ts', 'src/features/*/server.ts'],
			rules: {
				'oxc/no-barrel-file': 'off',
			},
		},
	],
	rules: {
		'no-restricted-imports': [
			'error',
			{
				patterns: [
					{
						// Feature internals are private; only `index.ts` and
						// `server.ts` are importable from outside the feature.
						regex: '^@/features/[^/]+/(?:components|hooks|lib|schema)(?:/|$)',
						message:
							'Import a feature through its public API (@/features/<name> or @/features/<name>/server).',
					},
				],
			},
		],
	},
});
