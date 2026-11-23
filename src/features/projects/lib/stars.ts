import 'server-only';
import { cacheLife } from 'next/cache';

import type { GitHubRepoResponse, ProjectStars } from '@/types/project';

/**
 * Live star count, cached for a day. Any failure (rate limit, network, a
 * renamed repo) falls back to the last known value, so the page never breaks.
 */
export const getStarCount = async ({
	repo,
	fallback,
}: ProjectStars): Promise<number> => {
	'use cache';
	cacheLife('days');

	try {
		const response = await fetch(`https://api.github.com/repos/${repo}`, {
			headers: { Accept: 'application/vnd.github+json' },
		});
		if (!response.ok) {
			return fallback;
		}
		const data = (await response.json()) as GitHubRepoResponse;
		return data.stargazers_count ?? fallback;
	} catch {
		return fallback;
	}
};
