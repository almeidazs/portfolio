import { defineConfig } from 'oxfmt';
import ultracite from 'ultracite/oxfmt';

export default defineConfig({
	...ultracite,
	ignorePatterns: [
		...(ultracite.ignorePatterns ?? []),
		'src/components/ui/**',
	],
	singleQuote: true,
	tabWidth: 4,
	useTabs: true,
});
