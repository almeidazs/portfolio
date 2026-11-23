import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { SiteHeader } from '@/components/layout/site-header';
import { NextUp } from '@/components/next-up';
import { CompanyHeader, Timeline } from '@/features/experience';
import { getCompany, getNextCompany } from '@/features/experience/server';
import { getProjects } from '@/features/projects/server';
import { pageMetadata } from '@/shared/seo';
import type { SlugParams } from '@/types/seo';

export const generateMetadata = async ({
	params,
}: SlugParams): Promise<Metadata> => {
	const { slug } = await params;
	const company = getCompany(slug);
	if (!company) {
		return {};
	}
	return pageMetadata({
		title: `${company.company} - Experience`,
		description: company.summary,
		path: `/experience/${company.slug}`,
	});
};

const Story = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const company = getCompany(slug);
	if (!company) {
		notFound();
	}
	const project = getProjects().find(
		(item) => item.experience === company.slug && item.hasCaseStudy
	);
	const next = getNextCompany(company.slug);

	return (
		<article>
			<CompanyHeader
				caseStudy={
					project
						? {
								href: `/projects/${project.slug}`,
								name: project.name,
							}
						: undefined
				}
				company={company}
			/>
			<Timeline company={company} />
			{next && next.slug !== company.slug ? (
				<NextUp
					href={`/experience/${next.slug}`}
					label="Next company"
					title={next.company}
				/>
			) : null}
		</article>
	);
};

// `params` is awaited inside Suspense so the route keeps a static shell.
const CompanyPage = ({ params }: SlugParams) => (
	<>
		<SiteHeader back={{ href: '/experience', label: 'Experience' }} />
		<Suspense>
			<Story params={params} />
		</Suspense>
	</>
);

export default CompanyPage;

export { getCompanyParams as generateStaticParams } from '@/features/experience/server';
