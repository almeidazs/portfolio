import type { MDXComponents } from 'mdx/types';

import { ScribbleLink } from '@/components/scribble-link';
import { cn } from '@/shared/utils';

import { CodeBlock } from './code-block';

/** Element mapping for every MDX document: a calm reading column. */
export const mdxComponents: MDXComponents = {
	a: ({ href = '', children }) => (
		<ScribbleLink href={href}>{children}</ScribbleLink>
	),
	pre: (props) => <CodeBlock {...props} />,
	// rehype-slug gives each h2 an id; the "#" links to it for sharing.
	h2: ({ className, children, id, ...props }) => (
		<h2
			className={cn(
				'heading text-strong mt-14 mb-3 scroll-mt-8 text-[1.25rem] leading-7 font-semibold tracking-[-0.015em] text-balance',
				className
			)}
			id={id}
			{...props}
		>
			{children}
			{id ? (
				<a
					aria-label="Link to this section"
					className="heading-anchor"
					href={`#${id}`}
				>
					#
				</a>
			) : null}
		</h2>
	),
	h3: ({ className, children, ...props }) => (
		<h3
			className={cn(
				'text-strong mt-10 mb-2 scroll-mt-8 font-semibold',
				className
			)}
			{...props}
		>
			{children}
		</h3>
	),
	p: ({ className, ...props }) => (
		<p className={cn('my-5 text-pretty', className)} {...props} />
	),
	strong: ({ className, ...props }) => (
		<strong
			className={cn('text-strong font-semibold', className)}
			{...props}
		/>
	),
	ul: ({ className, ...props }) => (
		<ul
			className={cn(
				'marker:text-muted my-5 list-disc space-y-2.5 pl-5',
				className
			)}
			{...props}
		/>
	),
	ol: ({ className, ...props }) => (
		<ol
			className={cn(
				'marker:text-muted my-5 list-decimal space-y-2.5 pl-5',
				className
			)}
			{...props}
		/>
	),
	li: ({ className, ...props }) => (
		<li className={cn('pl-1', className)} {...props} />
	),
	blockquote: ({ className, ...props }) => (
		<blockquote
			className={cn(
				'border-border text-muted my-8 border-l-2 pl-5',
				className
			)}
			{...props}
		/>
	),
	table: ({ className, ...props }) => (
		<div className="my-8 overflow-x-auto">
			<table
				className={cn('text-small w-full border-collapse', className)}
				{...props}
			/>
		</div>
	),
	th: ({ className, ...props }) => (
		<th
			className={cn(
				'border-divider text-muted border-b px-3 py-2 text-left font-medium',
				className
			)}
			{...props}
		/>
	),
	td: ({ className, ...props }) => (
		<td
			className={cn(
				'border-divider border-b px-3 py-2 tabular-nums',
				className
			)}
			{...props}
		/>
	),
	hr: () => <hr className="border-divider my-12" />,
};
