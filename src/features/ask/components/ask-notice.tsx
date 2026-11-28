import { ScribbleButton } from '@/components/scribble-button';
import { ASK_EMAIL_SUBJECT, openEmailComposer } from '@/shared/composer';
import type { AskErrorCode, AskNoticeProps, TurnLimitProps } from '@/types/ask';

const errorCopy: Record<AskErrorCode, string> = {
	bad_request: 'Something went wrong with that question.',
	blocked: "I couldn't verify this request. Refresh the page and try again.",
	rate_limited: "You've asked a lot in a short time. Try again in a bit.",
	too_long: 'That question is a bit long. Try a shorter one.',
	turn_limit: "That's all the questions for this chat.",
	unavailable: "The assistant isn't available right now.",
};

const emailMe = () => openEmailComposer({ subject: ASK_EMAIL_SUBJECT });

const retryable = new Set<AskErrorCode>(['bad_request', 'unavailable']);

/** A failed request: what happened, and a way out (retry and/or email). */
export const AskNotice = ({ code, onRetry }: AskNoticeProps) => (
	<p className="text-muted" role="alert">
		{errorCopy[code]}{' '}
		{retryable.has(code) ? (
			<>
				<ScribbleButton onClick={onRetry}>Try again</ScribbleButton>,
				or{' '}
			</>
		) : null}
		<ScribbleButton onClick={emailMe}>email me</ScribbleButton>.
	</p>
);

export const TurnLimit = ({ onStartOver }: TurnLimitProps) => (
	<p className="text-muted">
		{"That's all the questions for this chat. Let's continue over "}
		<ScribbleButton onClick={emailMe}>email</ScribbleButton>, or{' '}
		<ScribbleButton onClick={onStartOver}>start over</ScribbleButton>.
	</p>
);
