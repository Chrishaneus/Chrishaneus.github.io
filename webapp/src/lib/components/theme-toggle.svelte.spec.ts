import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import ThemeToggle from './theme-toggle.svelte';

afterEach(() => {
	delete document.documentElement.dataset.theme;
	localStorage.removeItem('theme');
});

describe('theme-toggle.svelte', () => {
	it('says which theme is on and what a click switches to', async () => {
		render(ThemeToggle);

		await expect
			.element(page.getByRole('button'))
			.toHaveAccessibleName('System theme, switch to light theme');
	});

	it('starts from the theme already on <html>', async () => {
		document.documentElement.dataset.theme = 'dark';
		render(ThemeToggle);

		await expect
			.element(page.getByRole('button'))
			.toHaveAccessibleName('Dark theme, switch to system theme');
	});

	it('cycles the theme on <html> and remembers it', async () => {
		render(ThemeToggle);
		const button = page.getByRole('button');

		await button.click();
		expect(document.documentElement.dataset.theme).toBe('light');
		expect(localStorage.getItem('theme')).toBe('light');
		await expect.element(button).toHaveAccessibleName('Light theme, switch to dark theme');

		await button.click();
		expect(document.documentElement.dataset.theme).toBe('dark');
		await button.click();
		expect(document.documentElement.dataset.theme).toBe('system');
	});
});
