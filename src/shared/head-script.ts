/** The site's only colour: the graphite ground, for the browser chrome. */
export const THEME_COLOR = '#171717';

/**
 * Runs in <head> before first paint:
 * - marks the page as scripted (`.js`), so script-only controls can show;
 * - opens a <details> when the URL fragment points at it, on load and on
 *   hash changes (Chromium only auto-expands them for find-in-page).
 */
export const headScript = `(() => {
	document.documentElement.classList.add('js');
	const open = () => {
		const id = decodeURIComponent(location.hash.slice(1));
		const target = id ? document.getElementById(id) : null;
		if (target instanceof HTMLDetailsElement) target.open = true;
	};
	addEventListener('hashchange', open);
	document.addEventListener('DOMContentLoaded', open);
})();`;
