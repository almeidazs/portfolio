export interface Chapter {
	/** `YYYY-MM`, when the date is worth showing. */
	at?: string;
	title: string;
	description: string;
	/** What this one was actually built with. */
	tech: string[];
}

export interface Company {
	slug: string;
	company: string;
	href?: string;
	role: string;
	/** `YYYY-MM` */
	start: string;
	/** `YYYY-MM`; absent while it's the current job. */
	end?: string;
	location?: string;
	summary: string;
	/** Oldest first, as it happened. */
	chapters: Chapter[];
}

export type ChapterInput = Omit<Chapter, 'tech'> &
	Partial<Pick<Chapter, 'tech'>>;

export type CompanyInput = Omit<Company, 'chapters'> & {
	chapters?: ChapterInput[];
};

export interface CompanyCardProps {
	company: Company;
}

export interface CompanyHeaderProps {
	company: Company;
	/** The matching case study, when the company is also a project. */
	caseStudy?: { href: string; name: string };
}

export interface TimelineProps {
	company: Company;
}

/** One stop on the timeline, with its hand-drawn rail and marker. */
export interface TimelineEntry {
	id: string;
	chapter: Chapter;
	rail: string;
	marker: string;
	last: boolean;
}

export interface TimelineItemProps {
	entry: TimelineEntry;
}

export interface InlineCodeTextProps {
	text: string;
}
