import { expect, test } from '@playwright/test';

test('the home page introduces the owner and their featured work', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	const featured = page.getByRole('region', { name: 'Featured projects' });
	await expect(featured.getByRole('article').first()).toBeVisible();
	await expect(page.getByRole('list', { name: 'Skills' })).toBeVisible();
});

test('visitors can browse projects, filter by tag and open one', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'See my work' }).click();
	await expect(page).toHaveURL('/projects');
	await expect(page.getByRole('heading', { name: 'Projects', level: 1 })).toBeVisible();

	const filters = page.getByRole('navigation', { name: 'Filter by tag' });
	await filters.getByRole('link', { name: /^python/ }).click();
	await expect(page).toHaveURL('/projects?tag=python');
	await expect(filters.getByRole('link', { name: /^python/ })).toHaveAttribute(
		'aria-current',
		'page'
	);
	for (const tags of await page.getByRole('list', { name: 'Tags' }).all()) {
		await expect(tags).toContainText('python');
	}

	const first = page.getByRole('article').first().getByRole('link').first();
	const title = await first.innerText();
	await first.click();
	await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
	await page.getByRole('link', { name: 'All projects', exact: true }).click();
	await expect(page).toHaveURL('/projects');
});

test('an unknown project is a 404 page', async ({ page }) => {
	const response = await page.goto('/projects/does-not-exist');

	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('every page is plain HTML', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await page.getByRole('link', { name: 'See my work' }).click();
		await page.getByRole('article').first().getByRole('link').first().click();
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await expect(page.getByRole('link', { name: /Source code|github/i }).first()).toBeVisible();
	});
});
