/**
 * Remark plugin (build time): counts the prose words of an MDX document and
 * adds `export const readingTime = <minutes>` to it. Code blocks count at a
 * quarter of prose speed, since people skim them.
 *
 * Plain .mjs because @next/mdx loads plugins by path and Turbopack runs them
 * outside the TypeScript pipeline.
 */
const WORDS_PER_MINUTE = 230;
const CODE_WEIGHT = 0.25;

const countWords = (text) => text.split(/\s+/u).filter(Boolean).length;

const walk = (node, totals) => {
	if (node.type === 'text' || node.type === 'inlineCode') {
		totals.prose += countWords(node.value);
	} else if (node.type === 'code') {
		totals.code += countWords(node.value);
	}
	for (const child of node.children ?? []) {
		walk(child, totals);
	}
};

const exportNode = (minutes) => ({
	type: 'mdxjsEsm',
	value: `export const readingTime = ${minutes};`,
	data: {
		estree: {
			type: 'Program',
			sourceType: 'module',
			body: [
				{
					type: 'ExportNamedDeclaration',
					specifiers: [],
					source: null,
					declaration: {
						type: 'VariableDeclaration',
						kind: 'const',
						declarations: [
							{
								type: 'VariableDeclarator',
								id: { type: 'Identifier', name: 'readingTime' },
								init: {
									type: 'Literal',
									value: minutes,
									raw: String(minutes),
								},
							},
						],
					},
				},
			],
		},
	},
});

const remarkReadingTime = () => (tree) => {
	const totals = { prose: 0, code: 0 };
	walk(tree, totals);
	const words = totals.prose + totals.code * CODE_WEIGHT;
	const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
	tree.children.push(exportNode(minutes));
};

export default remarkReadingTime;
