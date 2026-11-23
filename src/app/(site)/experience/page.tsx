import { SiteHeader } from '@/components/layout/site-header';
import { PageHeader } from '@/components/page-header';
import { ScribbleLink } from '@/components/scribble-link';
import { CompanyCard } from '@/features/experience';
import { getExperience } from '@/features/experience/server';
import { getProfile } from '@/features/profile/server';
import { pageMetadata } from '@/shared/seo';

const description =
	'Where I have worked. Open one to read the story, chapter by chapter.';

export const metadata = pageMetadata({
	title: 'Experience',
	description,
	path: '/experience',
});

const ExperiencePage = () => {
	const profile = getProfile();
	return (
		<>
			<SiteHeader back={{ href: '/', label: 'Home' }} />
			<PageHeader description={description} title="Experience" />

			<div className="flex flex-col gap-3">
				{getExperience().map((company) => (
					<CompanyCard company={company} key={company.slug} />
				))}
			</div>

			<p className="text-muted mt-14">
				Want the short version?{' '}
				{profile.cv ? (
					<>
						Download my{' '}
						<ScribbleLink download href={profile.cv}>
							résumé
						</ScribbleLink>
						, or{' '}
					</>
				) : null}
				<ScribbleLink href={`mailto:${profile.email}`}>
					email me
				</ScribbleLink>
				.
			</p>
		</>
	);
};

export default ExperiencePage;
