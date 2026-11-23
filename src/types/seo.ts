import type { Metadata } from 'next';

export interface PageMetadataInput {
	title?: string;
	description?: string;
	/** Route path, used for the canonical URL. */
	path: string;
	openGraph?: Metadata['openGraph'];
}

export type JsonLdData = Record<string, unknown>;

export interface JsonLdProps {
	data: JsonLdData;
}

export interface OgCardProps {
	title: string;
	eyebrow?: string;
}

export interface SlugParams {
	params: Promise<{ slug: string }>;
}
