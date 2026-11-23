import { SiteHeader } from '@/components/layout/site-header';
import { PageHeader } from '@/components/page-header';
import { ScribbleLink } from '@/components/scribble-link';

const NotFound = () => (
	<>
		<SiteHeader back={{ href: '/', label: 'Home' }} />
		<PageHeader
			description="This page doesn't exist, or it moved."
			title="Not found"
		>
			<p className="text-muted">
				Try the <ScribbleLink href="/">home page</ScribbleLink>, my{' '}
				<ScribbleLink href="/projects">projects</ScribbleLink> or my{' '}
				<ScribbleLink href="/blog">writing</ScribbleLink>.
			</p>
		</PageHeader>
	</>
);

export default NotFound;
