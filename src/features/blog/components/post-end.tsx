import { CircledLink } from '@/components/circled-link';
import { ScribbleLink } from '@/components/scribble-link';
import type { PostEndProps } from '@/types/blog';

export const PostEnd = ({ email }: PostEndProps) => (
	<p className="border-divider text-muted mt-16 border-t pt-6">
		Questions about this? <CircledLink href="/ask">Ask me</CircledLink>, or{' '}
		<ScribbleLink href={`mailto:${email}`}>email me</ScribbleLink>.
	</p>
);
