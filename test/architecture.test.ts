import { describe, expect, test } from 'bun:test';
import path from 'node:path';

import { Glob } from 'bun';

/**
 * Project conventions that a linter cannot express, enforced as tests:
 * - type declarations live in src/types
 * - tests live in test/
 * - shared utilities live in src/shared
 * - app/ holds routes only
 */
const root = path.join(import.meta.dir, '..');

const scan = (pattern: string) => [
	...new Glob(pattern).scanSync({ cwd: root }),
];

const typeDeclaration =
	/^\s*(?:export\s+)?(?:declare\s+)?(?:interface\s|enum\s|type\s+\w+(?:<[^>]*>)?\s*=)/mu;

describe('architecture', () => {
	test('types, interfaces and enums are declared only in src/types', async () => {
		const files = scan('{src,content}/**/*.{ts,tsx}').filter(
			(file) => !file.startsWith('src/types/')
		);
		const sources = await Promise.all(
			files.map((file) => Bun.file(path.join(root, file)).text())
		);
		const offenders = files.filter((_, index) =>
			typeDeclaration.test(sources[index] ?? '')
		);
		expect(offenders).toEqual([]);
	});

	test('tests live only in test/', () => {
		expect(scan('{src,content}/**/*.{test,spec}.{ts,tsx}')).toEqual([]);
	});

	test('shared utilities live in src/shared, not src/lib or src/utils', () => {
		expect(scan('src/{lib,utils}/**/*')).toEqual([]);
	});

	test('src/shared holds plain TypeScript only; components live in src/components', () => {
		expect(scan('src/shared/**/*.tsx')).toEqual([]);
	});

	test('app/ contains only route files', () => {
		const routeFile =
			/(?:^|\/)(?:page|layout|not-found|error|loading|route|template|default|icon|apple-icon|opengraph-image|twitter-image|sitemap|robots|manifest)\.(?:tsx?|mdx?)$/u;
		const stray = scan('src/app/**/*').filter(
			(file) => !routeFile.test(file)
		);
		expect(stray).toEqual([]);
	});
});
