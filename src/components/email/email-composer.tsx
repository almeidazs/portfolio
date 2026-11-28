'use client';

import { MailIcon, XIcon } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, MouseEvent } from 'react';

import { onEmailComposerOpen } from '@/shared/composer';
import { MAILTO_SOFT_LIMIT, buildMailto } from '@/shared/mailto';
import type {
	ComposerDraft,
	ComposerPosition,
	CopyStatus,
	EmailComposerProps,
} from '@/types/ui';

const COPY_RESET_MS = 2000;
const GAP = 12;

/**
 * "Email me": a compose dialog that hands the message to the visitor's own
 * mail app via `mailto:`. It is a native <dialog> opened with `showModal()`
 * straight from the click, so Esc, focus trapping and focus return are the
 * browser's, with no effects. Without JavaScript the trigger is a plain
 * mailto link. State lives here, so a draft survives closing.
 */
export const EmailComposer = ({ email }: EmailComposerProps) => {
	const [subject, setSubject] = useState('');
	const [message, setMessage] = useState('');
	const [copy, setCopy] = useState<CopyStatus>('idle');
	const [sent, setSent] = useState(false);
	const [isMac, setIsMac] = useState(false);
	const [position, setPosition] = useState<ComposerPosition>();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const addressRef = useRef<HTMLInputElement>(null);
	const subjectRef = useRef<HTMLInputElement>(null);
	const messageRef = useRef<HTMLTextAreaElement>(null);
	const triggerRef = useRef<HTMLAnchorElement>(null);
	// The subject a caller suggested, while the visitor hasn't made it theirs.
	const suggestedSubject = useRef('');
	const titleId = useId();

	const mailto = buildMailto(email, { subject, body: message });
	const canSend = message.trim().length > 0;
	const modifier = isMac ? '⌘' : 'Ctrl';

	// Anchor above the trigger, right-aligned with it (desktop only; CSS turns
	// the dialog into a bottom sheet on small screens). Clamped so the panel
	// stays on screen when the trigger is scrolled out of view.
	const anchorTo = (trigger: HTMLElement) => {
		const rect = trigger.getBoundingClientRect();
		setPosition({
			bottom: Math.max(GAP, window.innerHeight - rect.top + GAP),
			right: Math.max(0, window.innerWidth - rect.right),
		});
	};

	const openComposer = (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
		anchorTo(event.currentTarget);
		setIsMac(/Mac|iPhone|iPad/u.test(navigator.userAgent));
		setSent(false);
		dialogRef.current?.showModal();
		subjectRef.current?.focus();
	};

	// Opened from elsewhere on the site (the Ask page's error notices). There
	// is no click on the trigger, so the panel is anchored to it anyway, a
	// given subject fills an empty field and the keyboard lands on the message.
	const openWithDraft = (draft: ComposerDraft) => {
		if (triggerRef.current) {
			anchorTo(triggerRef.current);
		}
		setIsMac(/Mac|iPhone|iPad/u.test(navigator.userAgent));
		setSent(false);
		if (draft.subject && !subject) {
			suggestedSubject.current = draft.subject;
			setSubject(draft.subject);
		}
		dialogRef.current?.showModal();
		messageRef.current?.focus();
	};

	// A ref callback instead of an effect: the listener lives as long as the
	// dialog is mounted, and React 19 runs the returned cleanup on unmount.
	const bindDialog = (node: HTMLDialogElement | null) => {
		dialogRef.current = node;
		if (!node) {
			return;
		}
		const unsubscribe = onEmailComposerOpen(openWithDraft);
		return () => {
			unsubscribe();
			dialogRef.current = null;
		};
	};

	const close = () => dialogRef.current?.close();

	// A suggested subject belongs to the page that asked for it. If the
	// visitor closes without writing anything, drop it so it doesn't follow
	// them around the site; once they type a message, the draft is theirs.
	const onClose = () => {
		if (
			suggestedSubject.current &&
			subject === suggestedSubject.current &&
			message.trim() === ''
		) {
			setSubject('');
		}
		suggestedSubject.current = '';
	};

	const send = () => {
		if (!canSend) {
			return;
		}
		window.location.href = mailto;
		setSent(true);
	};

	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		send();
	};

	const sendOnShortcut = (
		event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			send();
		}
	};

	const copyAddress = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopy('copied');
		} catch {
			addressRef.current?.select();
			setCopy('failed');
		}
		setTimeout(() => setCopy('idle'), COPY_RESET_MS);
	};

	return (
		<>
			<a
				aria-haspopup="dialog"
				className="text-text hover:text-strong inline-flex items-center gap-1.5 transition-colors duration-150"
				href={`mailto:${email}`}
				onClick={openComposer}
				ref={triggerRef}
			>
				<MailIcon aria-hidden className="size-3.5" strokeWidth={1.75} />
				Email me
			</a>

			<dialog
				aria-labelledby={titleId}
				className="composer-layer"
				onClose={onClose}
				ref={bindDialog}
				style={{
					'--composer-bottom': position
						? `${position.bottom}px`
						: undefined,
					'--composer-right': position
						? `${position.right}px`
						: undefined,
				}}
			>
				{/* Clicking anywhere outside the panel closes it, like a popover. */}
				<button
					aria-hidden
					className="absolute inset-0 size-full cursor-default"
					onClick={close}
					tabIndex={-1}
					type="button"
				/>
				<form className="composer" onSubmit={onSubmit}>
					<div className="border-divider flex items-center justify-between border-b py-2.5 pr-2.5 pl-4">
						<h2
							className="text-small text-strong font-medium"
							id={titleId}
						>
							New message
						</h2>
						<button
							aria-label="Close"
							className="text-muted hover:bg-tint-hover hover:text-strong grid size-7 place-items-center rounded-full transition-colors duration-300"
							onClick={close}
							type="button"
						>
							<XIcon aria-hidden className="size-3.5" />
						</button>
					</div>

					<div className="field-row">
						<label
							className="field-label"
							htmlFor={`${titleId}-to`}
						>
							To
						</label>
						<input
							className="text-label text-text min-w-0 flex-1 bg-transparent font-mono outline-none"
							id={`${titleId}-to`}
							readOnly
							ref={addressRef}
							value={email}
						/>
						<button
							className="text-muted hover:bg-tint-hover hover:text-strong shrink-0 rounded-full px-2 py-0.5 text-[0.75rem] transition-colors duration-150"
							onClick={copyAddress}
							type="button"
						>
							{copy === 'copied' ? 'Copied' : 'Copy'}
						</button>
					</div>
					{copy === 'failed' ? (
						<output className="text-muted block px-4 pt-1.5 pl-[5.25rem] text-[0.75rem]">
							Press {modifier}+C to copy.
						</output>
					) : null}

					<label className="field-row">
						<span className="field-label">Subject</span>
						<input
							className="text-small text-strong placeholder:text-placeholder min-w-0 flex-1 bg-transparent outline-none"
							onChange={(event) => setSubject(event.target.value)}
							onKeyDown={sendOnShortcut}
							placeholder="Optional"
							ref={subjectRef}
							value={subject}
						/>
					</label>

					<textarea
						aria-label="Message"
						className="text-small text-strong placeholder:text-placeholder block [field-sizing:content] max-h-64 min-h-36 w-full resize-none bg-transparent px-4 py-3 outline-none"
						onChange={(event) => setMessage(event.target.value)}
						onKeyDown={sendOnShortcut}
						placeholder="What's on your mind?"
						ref={messageRef}
						value={message}
					/>

					{message.length > MAILTO_SOFT_LIMIT ? (
						<p className="text-muted px-4 pb-1 text-[0.75rem]">
							Long messages can be cut off by some mail apps. You
							can copy it and paste it instead.
						</p>
					) : null}

					<div className="flex items-center justify-between gap-3 py-3 pr-3 pl-4">
						<output className="text-muted text-[0.75rem]">
							{sent ? (
								<>
									Your mail app should open now. Nothing
									happened?{' '}
									<button
										className="hover:text-strong underline underline-offset-2"
										onClick={copyAddress}
										type="button"
									>
										{copy === 'copied'
											? 'Copied'
											: 'Copy my address'}
									</button>
								</>
							) : (
								<span className="font-mono">
									<kbd className="kbd">{modifier}</kbd>{' '}
									<kbd className="kbd">↵</kbd> to send
								</span>
							)}
						</output>
						<button
							className="primary-pill"
							disabled={!canSend}
							type="submit"
						>
							Send
						</button>
					</div>
				</form>
			</dialog>
		</>
	);
};
