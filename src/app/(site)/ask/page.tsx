import { Circled } from '@/components/circled';
import { SiteHeader } from '@/components/layout/site-header';
import { ScribbleLink } from '@/components/scribble-link';
import { Signature } from '@/components/signature';
import { AskChat } from '@/features/ask';
import { getProfile } from '@/features/profile/server';
import { pageMetadata } from '@/shared/seo';

export const metadata = pageMetadata({
	title: 'Ask me anything',
	description:
		'An assistant that has read my notes answers questions about my work.',
	path: '/ask',
});

const AskPage = () => {
	const { email } = getProfile();
	return (
		<>
			<SiteHeader back={{ href: '/', label: 'Home' }} />
			<header className="pt-10 pb-6 sm:pt-16">
				<h1 className="text-display text-strong font-semibold tracking-[-0.035em]">
					<Circled>Ask me</Circled> anything
				</h1>
			</header>
			<noscript>
				<p className="text-muted mb-6">
					This needs JavaScript. You can{' '}
					<ScribbleLink href={`mailto:${email}`}>
						email me
					</ScribbleLink>{' '}
					instead.
				</p>
			</noscript>
			<AskChat
				email={email}
				mark={<Signature className="h-4 opacity-70" />}
			/>
		</>
	);
};

export default AskPage;
