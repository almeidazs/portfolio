import { serializeJsonLd } from '@/shared/seo';
import type { JsonLdProps } from '@/types/seo';

/** The only JSON-LD injection point; `serializeJsonLd` escapes `<`. */
export const JsonLd = ({ data }: JsonLdProps) => (
	<script
		// oxlint-disable-next-line react/no-danger -- escaped JSON, see serializeJsonLd
		dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
		type="application/ld+json"
	/>
);
