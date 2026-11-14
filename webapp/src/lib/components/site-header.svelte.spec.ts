import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import SiteHeader from './site-header.svelte';

describe('site-header.svelte', () => {
	it('shows the sections', async () => {
		render(SiteHeader, { name: 'Alex Rivera', pathname: '/' });

		const nav = page.getByRole('navigation', { name: 'Main' });
		await expect.element(nav.getByRole('link', { name: 'Home' })).toBeVisible();
		await expect.element(nav.getByRole('link', { name: 'Projects' })).toBeVisible();
	});

	it('marks the current section, including pages inside it', async () => {
		render(SiteHeader, { name: 'Alex Rivera', pathname: '/projects/trail-map' });

		await expect
			.element(page.getByRole('link', { name: 'Projects' }))
			.toHaveAttribute('aria-current', 'page');
		await expect
			.element(page.getByRole('link', { name: 'Home' }))
			.not.toHaveAttribute('aria-current');
	});

	it('links the name home', async () => {
		render(SiteHeader, { name: 'Alex Rivera', pathname: '/projects' });

		await expect
			.element(page.getByRole('link', { name: 'Alex Rivera' }))
			.toHaveAttribute('href', '/');
	});
});
