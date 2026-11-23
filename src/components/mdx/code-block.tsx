'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ComponentProps } from 'react';

const COPIED_MS = 2000;

/**
 * Highlighted code (rendered on the server by rehype-pretty-code) with a copy
 * button. The text is read from the DOM at click time, so nothing is passed
 * twice and no effect is needed. The button only shows once scripts run
 * (`html.js`), so without JavaScript the code is simply selectable.
 */
export const CodeBlock = ({ children, ...props }: ComponentProps<'pre'>) => {
	const preRef = useRef<HTMLPreElement>(null);
	const [copied, setCopied] = useState(false);

	const copy = async () => {
		const text = preRef.current?.textContent ?? '';
		try {
			await navigator.clipboard.writeText(text.trimEnd());
			setCopied(true);
			setTimeout(() => setCopied(false), COPIED_MS);
		} catch {
			// Clipboard blocked: the code stays selectable by hand.
		}
	};

	return (
		<div className="code-block">
			<pre {...props} ref={preRef}>
				{children}
			</pre>
			<button
				className="code-copy"
				data-copied={copied || undefined}
				onClick={copy}
				type="button"
			>
				{copied ? (
					<CheckIcon
						aria-hidden
						className="size-3.5"
						strokeWidth={1.8}
					/>
				) : (
					<CopyIcon
						aria-hidden
						className="size-3.5"
						strokeWidth={1.7}
					/>
				)}
				<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
			</button>
		</div>
	);
};
