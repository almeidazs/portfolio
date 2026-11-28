// How many trailing characters may be trimmed to reach something parseable.
const MAX_TRIM = 16;

/** Closes whatever a half-streamed JSON text left open: a string, then brackets. */
const close = (text: string): string => {
	const closers: string[] = [];
	let inString = false;
	let escaped = false;
	for (const char of text) {
		if (inString) {
			if (escaped) {
				escaped = false;
			} else if (char === '\\') {
				escaped = true;
			} else if (char === '"') {
				inString = false;
			}
		} else if (char === '"') {
			inString = true;
		} else if (char === '{') {
			closers.push('}');
		} else if (char === '[') {
			closers.push(']');
		} else if (char === '}' || char === ']') {
			closers.pop();
		}
	}
	// A lone backslash at the very end would escape the closing quote.
	const open = inString && escaped ? text.slice(0, -1) : text;
	return `${open}${inString ? '"' : ''}${closers.toReversed().join('')}`;
};

// A key with no value yet (`"a":}`), or a key still being typed (`,"a"}`).
const danglingKey = /,?\s*"(?:[^"\\]|\\.)*"\s*:\s*(?=[}\]])/gu;
const danglingName = /,\s*"(?:[^"\\]|\\.)*"\s*(?=\})/gu;
const trailingComma = /,\s*(?=[}\]])/gu;

/**
 * Parses JSON that is still arriving. It closes open strings and brackets and
 * drops a half-written key, so the text of a long string value can be shown
 * as it is typed. Returns `undefined` when nothing usable has arrived yet.
 */
export const parsePartialJson = (text: string): unknown => {
	let candidate = text.trim();
	for (let trimmed = 0; trimmed <= MAX_TRIM && candidate; trimmed += 1) {
		const repaired = close(candidate)
			.replaceAll(danglingKey, '')
			.replaceAll(danglingName, '')
			.replaceAll(trailingComma, '');
		try {
			return JSON.parse(repaired);
		} catch {
			candidate = candidate.slice(0, -1);
		}
	}
	return undefined;
};
