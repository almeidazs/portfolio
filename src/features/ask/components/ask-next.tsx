import type { AskNextProps } from '@/types/ask';

/** Follow-up questions the visitor can ask with one click. */
export const AskNext = ({ questions, onAsk }: AskNextProps) => (
	<div className="flex flex-col gap-3">
		<p className="text-muted font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
			Ask next
		</p>
		<ul className="flex flex-col items-start gap-3">
			{questions.map((question) => (
				<li key={question}>
					<button
						className="text-strong decoration-border cursor-pointer text-left underline underline-offset-4 transition-colors duration-150 hover:decoration-current"
						onClick={() => onAsk(question)}
						type="button"
					>
						{question}
					</button>
				</li>
			))}
		</ul>
	</div>
);
