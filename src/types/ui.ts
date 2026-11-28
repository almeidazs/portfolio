import type { ReactNode } from 'react';

export interface SectionProps {
	/** Short label rendered as the section's heading. */
	label: string;
	id?: string;
	action?: ReactNode;
	children: ReactNode;
}

export interface IndexRowProps {
	/** Rows without a destination render as static text. */
	href?: string;
	/** External links open in a new tab. */
	external?: boolean;
	title: ReactNode;
	description?: ReactNode;
	/** Right-aligned detail: a year, a date, a star count. */
	meta?: ReactNode;
}

export interface PageHeaderProps {
	title: string;
	description?: ReactNode;
	children?: ReactNode;
}

export interface ScribbleLinkProps {
	href: string;
	children: ReactNode;
	/** Download the target (a file under `public/`) instead of navigating. */
	download?: boolean;
}

export interface CircledLinkProps {
	href: string;
	children: ReactNode;
}

export interface SiteHeaderProps {
	/** Where the back link goes from this page, and its label. */
	back: { href: string; label: string };
}

export interface EmailComposerProps {
	email: string;
}

/** What a caller can prefill when it opens the compose dialog. */
export interface ComposerDraft {
	subject?: string;
}

export type CopyStatus = 'copied' | 'failed' | 'idle';

/** Where the compose dialog sits on desktop, measured from the viewport. */
export interface ComposerPosition {
	bottom: number;
	right: number;
}

export interface CircledProps {
	children: ReactNode;
}

export interface ScribbleButtonProps {
	children: ReactNode;
	onClick: () => void;
	disabled?: boolean;
	/** Draw the hand-made underline. Defaults to true. */
	underlined?: boolean;
}

export interface SignatureProps {
	className?: string;
}

export interface NextUpProps {
	/** Small mono label, e.g. "Next project". */
	label: string;
	href: string;
	title: string;
}
