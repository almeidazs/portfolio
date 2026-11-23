import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { SiteHeader } from '@/components/layout/site-header';
import { ScribbleLink } from '@/components/scribble-link';
import { NextProject, ProjectHeader, StarCount } from '@/features/projects';
import {
	getCaseStudyContent,
	getNextCaseStudy,
	getProject,
	getStars,
} from '@/features/projects/server';
import { pageMetadata } from '@/shared/seo';
import type { SlugParams } from '@/types/seo';

export const generateMetadata = async ({
	params,
}: SlugParams): Promise<Metadata> => {
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) {
		return {};
	}
	return pageMetadata({
		title: project.name,
		description: project.summary,
		path: `/projects/${project.slug}`,
	});
};

// Components available to every case study's MDX.
const caseStudyComponents = { Stars: StarCount };

const CaseStudy = async ({ params }: SlugParams) => {
	const { slug } = await params;
	const project = getProject(slug);
	const Content = await getCaseStudyContent(slug);
	if (!(project && Content)) {
		notFound();
	}
	const stars = await getStars(project);
	const next = getNextCaseStudy(project.slug);

	return (
		<article>
			<ProjectHeader project={project} stars={stars} />
			<div className="[&>:first-child]:mt-0">
				<Content components={caseStudyComponents} />
			</div>
			{project.experience ? (
				<p className="text-muted mt-10">
					The full story, chapter by chapter, is in my{' '}
					<ScribbleLink href={`/experience/${project.experience}`}>
						experience
					</ScribbleLink>
					.
				</p>
			) : null}
			{next && next.slug !== project.slug ? (
				<NextProject project={next} />
			) : null}
		</article>
	);
};

// `params` is awaited inside Suspense so the route keeps a static shell.
const ProjectPage = ({ params }: SlugParams) => (
	<>
		<SiteHeader back={{ href: '/projects', label: 'Projects' }} />
		<Suspense>
			<CaseStudy params={params} />
		</Suspense>
	</>
);

export default ProjectPage;

export { getCaseStudyParams as generateStaticParams } from '@/features/projects/server';
