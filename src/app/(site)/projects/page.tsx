import { SiteHeader } from '@/components/layout/site-header';
import { PageHeader } from '@/components/page-header';
import { Section } from '@/components/section';
import { WorkList } from '@/features/projects';
import { getWork } from '@/features/projects/server';
import { pageMetadata } from '@/shared/seo';

const description =
	'Things I designed, built and shipped, most of them in the open.';

export const metadata = pageMetadata({
	title: 'Projects',
	description,
	path: '/projects',
});

const ProjectsPage = async () => {
	const work = await getWork();
	return (
		<>
			<SiteHeader back={{ href: '/', label: 'Home' }} />
			<PageHeader description={description} title="Projects" />
			<Section id="projects" label="All projects">
				<WorkList items={work} />
			</Section>
		</>
	);
};

export default ProjectsPage;
