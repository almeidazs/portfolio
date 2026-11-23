/** `Rock Flow, because spreadsheets…` → `rock-flow-because-spreadsheets…` */
export const slugify = (value: string): string =>
	value
		.normalize('NFKD')
		.replaceAll(/[̀-ͯ]/gu, '')
		.toLowerCase()
		.replaceAll(/[^a-z0-9]+/gu, '-')
		.replaceAll(/^-|-$/gu, '');

export const chapterAnchor = (companySlug: string, title: string): string =>
	`${companySlug}-${slugify(title)}`;
