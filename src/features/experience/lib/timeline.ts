import { sketchMarker, sketchRail } from '@/shared/sketch';
import type { Company, TimelineEntry } from '@/types/experience';

import { chapterAnchor } from './anchor';

/** Chapters with their hand-drawn pieces, seeded so each stop differs. */
export const buildTimeline = (company: Company): TimelineEntry[] =>
	company.chapters.map((chapter, index) => ({
		id: chapterAnchor(company.slug, chapter.title),
		chapter,
		rail: sketchRail(900 + index * 7),
		marker: sketchMarker(700 + index * 5),
		last: index === company.chapters.length - 1,
	}));
