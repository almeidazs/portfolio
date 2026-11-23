import Intro from '@content/intro.mdx';
import type { MDXComponents } from 'mdx/types';

import { CircledLink } from '@/components/circled-link';
import { ScribbleLink } from '@/components/scribble-link';
import type { IntroProps } from '@/types/profile';

const introComponents: MDXComponents = {
	// Spacing comes from the wrapper; skip the article prose styles.
	p: ({ children }) => <p>{children}</p>,
	a: ({ href = '', children }) => (
		<ScribbleLink href={href}>{children}</ScribbleLink>
	),
	AskMe: () => <CircledLink href="/ask">Ask me</CircledLink>,
};

/** The home's top: who I am and what I do. */
export const ProfileIntro = ({ profile }: IntroProps) => (
	<section aria-labelledby="intro-name" className="pt-24 sm:pt-36">
		<h1
			className="text-display text-strong font-semibold tracking-[-0.035em]"
			id="intro-name"
		>
			{`I'm ${profile.name}`}
		</h1>
		<p className="text-muted mt-3">
			{profile.role} at{' '}
			<ScribbleLink href={profile.company.href}>
				{profile.company.label}
			</ScribbleLink>
		</p>
		<div className="intro-copy mt-9 flex flex-col gap-[1.125rem]">
			<Intro components={introComponents} />
		</div>
	</section>
);
