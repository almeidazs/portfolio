import { headScript } from '@/shared/head-script';

/** Blocking <head> script; see src/shared/head-script.ts. */
export const HeadScript = () => (
	<script
		// oxlint-disable-next-line react/no-danger -- static string authored in src/shared
		dangerouslySetInnerHTML={{ __html: headScript }}
	/>
);
