// Light, dark, or following the system. The site is static, so the choice is kept in localStorage and
// app.html applies it before the page paints, so it never flashes the wrong theme; layout.css styles
// each `data-theme` on <html>.

export const THEMES = ['system', 'light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

/** The localStorage key; app.html reads the same one. */
export const THEME_KEY = 'theme';

export function parseTheme(value: string | null | undefined): Theme {
	return THEMES.includes(value as Theme) ? (value as Theme) : 'system';
}

/** The theme after this one, for a single button that cycles through them. */
export function nextTheme(theme: Theme): Theme {
	return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
}

/** The theme on <html> right now, as app.html set it. */
export function currentTheme(): Theme {
	return parseTheme(document.documentElement.dataset.theme);
}

/** Apply a theme in the browser right away and remember it for the next visit. */
export function applyTheme(theme: Theme) {
	document.documentElement.dataset.theme = theme;
	try {
		localStorage.setItem(THEME_KEY, theme);
	} catch {
		// Storage can be blocked (private windows, strict settings); the theme still applies for now.
	}
}
