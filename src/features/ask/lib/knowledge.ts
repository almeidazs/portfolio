import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { posts as postRegistry } from '@content/blog';
import { caseStudies } from '@content/projects';

import { getAllPosts } from '@/features/blog/server';
import { getExperience } from '@/features/experience/server';
import { getProfile } from '@/features/profile/server';
import { getProjects } from '@/features/projects/server';
import { showDrafts } from '@/shared/site';
import type { KnowledgeSource } from '@/types/ask';

import { buildSystemPrompt, mdxToText } from './prompt';

const contentDir = path.join(process.cwd(), 'content');

// The MDX bodies are read as text here because the assistant needs the words,
// not the compiled components. `next.config.ts` traces `content/` into this
// route so the files exist at runtime.
const readContent = (file: string): Promise<string> =>
	readFile(path.join(contentDir, file), 'utf-8').catch(() => '');

const loadSources = async (): Promise<KnowledgeSource[]> => {
	const profile = getProfile();
	const projects = getProjects();
	const allPosts = await getAllPosts();
	const posts = allPosts.filter((post) => showDrafts || !post.draft);

	const caseStudySlugs = Object.keys(caseStudies);
	const [notes, caseStudyTexts, postBodies] = await Promise.all([
		readContent('notes.md'),
		Promise.all(
			caseStudySlugs.map((slug) => readContent(`projects/${slug}.mdx`))
		),
		Promise.all(
			posts.flatMap((post) =>
				post.slug in postRegistry
					? [readContent(`blog/${post.slug}/post.mdx`)]
					: []
			)
		),
	]);

	const caseStudyBySlug = new Map(
		caseStudySlugs.map((slug, index) => [slug, caseStudyTexts[index] ?? ''])
	);

	const experience = getExperience()
		.map((company) =>
			[
				`## ${company.company} (/experience/${company.slug}): ${company.role}, ${company.start} to ${company.end ?? 'now'}`,
				company.summary,
				...company.chapters.map(
					(chapter) =>
						`### ${chapter.at ?? ''} ${chapter.title}\n${chapter.description}`
				),
			].join('\n')
		)
		.join('\n\n');

	return [
		{
			title: 'Profile',
			body: [
				`Name: ${profile.name}. Role: ${profile.role} at ${profile.company.label} (${profile.company.href}).`,
				`Email: ${profile.email}.`,
				`Links: ${profile.links.map((link) => `${link.label} ${link.href}`).join(', ')}.`,
				profile.cv ? `Resume: ${profile.cv}.` : '',
			].join('\n'),
		},
		// The template's instructions live in an HTML comment; only real notes count.
		{
			title: 'Notes',
			body: notes.replaceAll(/<!--[\s\S]*?-->/gu, '').trim(),
		},
		{ title: 'Experience', body: experience },
		{
			title: 'Projects',
			body: projects
				.map(
					(project) =>
						`## ${project.name} (/projects/${project.slug}): ${project.role}, ${project.year}, ${project.status}\n${project.summary}\n${mdxToText(caseStudyBySlug.get(project.slug) ?? '')}`
				)
				.join('\n\n'),
		},
		{
			title: 'Writing',
			body: posts
				.map(
					(post, index) =>
						`## ${post.title} (/blog/${post.slug}), ${post.publishedAt.toISOString().slice(0, 10)}\n${mdxToText(postBodies[index] ?? '')}`
				)
				.join('\n\n'),
		},
	].filter((source) => source.body.length > 0);
};

let systemPrompt: Promise<string> | undefined;

/** Built once per server instance; the content only changes on deploy. */
export const getSystemPrompt = (): Promise<string> => {
	systemPrompt ??= loadSources().then((sources) => {
		const { name, email } = getProfile();
		return buildSystemPrompt({ name, email, sources });
	});
	return systemPrompt;
};
