/** Some mail apps truncate long `mailto:` links; warn past this length. */
export const MAILTO_SOFT_LIMIT = 1800;

export const buildMailto = (
	to: string,
	{ subject, body }: { subject: string; body: string }
): string => {
	const params = new URLSearchParams();
	if (subject.trim()) {
		params.set('subject', subject.trim());
	}
	if (body.trim()) {
		params.set('body', body.trim());
	}
	// URLSearchParams encodes spaces as `+`, which mail apps show literally.
	const query = params.toString().replaceAll('+', '%20');
	return query ? `mailto:${to}?${query}` : `mailto:${to}`;
};
