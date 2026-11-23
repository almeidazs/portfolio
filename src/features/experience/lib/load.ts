import 'server-only';
import { experience as rawExperience } from '@content/experience';

import type { Company } from '@/types/experience';

import { companySchema } from '../schema';

// Parsed once at module scope; invalid content fails the build.
const companies: readonly Company[] = companySchema
	.array()
	.parse(rawExperience)
	.toSorted((a, b) => b.start.localeCompare(a.start));

export const getExperience = (): readonly Company[] => companies;

export const getCompany = (slug: string): Company | undefined =>
	companies.find((company) => company.slug === slug);

export const getCompanyParams = (): { slug: string }[] =>
	companies.map((company) => ({ slug: company.slug }));

/** The company listed after this one (older), wrapping to the first. */
export const getNextCompany = (slug: string): Company | undefined => {
	const index = companies.findIndex((company) => company.slug === slug);
	return index === -1 ? undefined : companies[(index + 1) % companies.length];
};
