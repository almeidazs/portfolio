export interface FeedItem {
	title: string;
	description: string;
	url: string;
	publishedAt: Date;
}

export interface FeedInput {
	title: string;
	description: string;
	siteUrl: string;
	feedUrl: string;
	items: readonly FeedItem[];
}
