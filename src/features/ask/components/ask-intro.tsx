import { ScribbleButton } from '@/components/scribble-button';
import { askSuggestions } from '@/shared/ask';
import type { AskIntroProps } from '@/types/ask';

const separator = (index: number) => {
	if (index < askSuggestions.length - 2) {
		return ', ';
	}
	return index === askSuggestions.length - 2 ? ' or ' : null;
};

/** What the assistant is, with suggested questions as scribbled buttons. */
export const AskIntro = ({ disabled, onAsk }: AskIntroProps) => (
	<p className="text-muted">
		{
			"An agent that has read my notes answers for me, and tells you when it doesn't know. Ask about "
		}
		{askSuggestions.map((suggestion, index) => (
			<span key={suggestion.label}>
				<ScribbleButton
					disabled={disabled}
					onClick={() => onAsk(suggestion.question)}
					underlined={false}
				>
					{suggestion.label}
				</ScribbleButton>
				{separator(index)}
			</span>
		))}
		.
	</p>
);
