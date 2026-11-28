import type { ComposerDraft } from '@/types/ui';

const OPEN_EVENT = 'email-composer:open';

/** Subject used when the Ask page sends someone to the composer. */
export const ASK_EMAIL_SUBJECT = 'A question from the Ask page';

/** Asks the mounted email composer to open, optionally with a draft. */
export const openEmailComposer = (draft: ComposerDraft = {}): void => {
	window.dispatchEvent(
		new CustomEvent<ComposerDraft>(OPEN_EVENT, { detail: draft })
	);
};

/** Listens for `openEmailComposer`; returns the unsubscribe function. */
export const onEmailComposerOpen = (
	handler: (draft: ComposerDraft) => void
): (() => void) => {
	const listener = (event: Event) =>
		handler((event as CustomEvent<ComposerDraft>).detail);

	window.addEventListener(OPEN_EVENT, listener);

	return () => window.removeEventListener(OPEN_EVENT, listener);
};
