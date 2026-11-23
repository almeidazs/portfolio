'use client';

import { useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';

import { ASK_LIMITS } from '@/shared/ask';
import type { AskFormProps } from '@/types/ask';

/** The question box: Enter sends, Shift+Enter adds a line, Send becomes Stop. */
export const AskForm = ({
	busy,
	mark,
	onAsk,
	onStop,
	onStartOver,
}: AskFormProps) => {
	const [input, setInput] = useState('');
	const tooLong = input.length > ASK_LIMITS.questionLength;
	const canSend = !(busy || tooLong) && input.trim().length > 0;

	const submit = () => {
		if (canSend) {
			onAsk(input);
			setInput('');
		}
	};

	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		submit();
	};

	const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		if (
			event.key === 'Enter' &&
			!event.shiftKey &&
			!event.nativeEvent.isComposing
		) {
			event.preventDefault();
			submit();
		}
	};

	return (
		<form className="ask-box" onSubmit={onSubmit}>
			<label className="sr-only" htmlFor="ask-input">
				Your question
			</label>
			<textarea
				className="text-strong placeholder:text-placeholder block [field-sizing:content] max-h-48 min-h-14 w-full resize-none bg-transparent px-4 pt-3.5 outline-none"
				id="ask-input"
				onChange={(event) => setInput(event.target.value)}
				onKeyDown={onKeyDown}
				placeholder="What are you curious about?"
				rows={1}
				value={input}
			/>
			<div className="flex items-center justify-between gap-3 px-3 pt-1 pb-3 pl-4">
				<span className="text-muted flex items-center font-mono text-[0.75rem]">
					{input.length >= ASK_LIMITS.counterFrom ? (
						<span className={tooLong ? 'text-danger' : undefined}>
							{input.length}/{ASK_LIMITS.questionLength}
						</span>
					) : (
						mark
					)}
				</span>
				<span className="flex items-center gap-3">
					{onStartOver && !busy ? (
						<button
							className="text-muted hover:text-strong text-[0.8125rem] transition-colors duration-150"
							onClick={onStartOver}
							type="button"
						>
							Start over
						</button>
					) : null}
					{busy ? (
						<button
							className="primary-pill"
							onClick={onStop}
							type="button"
						>
							Stop
						</button>
					) : (
						<button
							className="primary-pill"
							disabled={!canSend}
							type="submit"
						>
							Send
						</button>
					)}
				</span>
			</div>
		</form>
	);
};
