import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import type { Project } from '#lib/types.ts';
import ProjectCard from './project-card.svelte';

const project: Project = {
	slug: 'trail-map',
	title: 'Trail Map',
	summary: 'Offline hiking maps.',
	body: '',
	tags: ['svelte', 'maps'],
	organization: '',
	repositories: [],
	liveUrl: '',
	featured: false,
	year: 2025
};

describe('project-card.svelte', () => {
	it('links the title to the project page', async () => {
		render(ProjectCard, { project });

		await expect
			.element(page.getByRole('link', { name: 'Trail Map' }))
			.toHaveAttribute('href', '/projects/trail-map');
	});

	it('shows the summary, year and tags', async () => {
		render(ProjectCard, { project });

		await expect.element(page.getByText('Offline hiking maps.')).toBeVisible();
		await expect.element(page.getByText('2025')).toBeVisible();
		await expect.element(page.getByRole('list', { name: 'Tags' })).toHaveTextContent('svelte');
		await expect.element(page.getByRole('list', { name: 'Tags' })).toHaveTextContent('maps');
	});

	it('leaves the tag list out when there are no tags', async () => {
		render(ProjectCard, { project: { ...project, tags: [] } });

		await expect.element(page.getByRole('list', { name: 'Tags' })).not.toBeInTheDocument();
	});

	it('badges featured projects only', async () => {
		const { rerender } = render(ProjectCard, { project });
		await expect.element(page.getByText('Featured')).not.toBeInTheDocument();

		await rerender({ project: { ...project, featured: true } });
		await expect.element(page.getByText('Featured')).toBeVisible();
	});

	it('names the organization when the project belongs to one', async () => {
		const { rerender } = render(ProjectCard, { project });
		await expect.element(page.getByText('with ')).not.toBeInTheDocument();

		await rerender({ project: { ...project, organization: 'trail-club' } });
		await expect.element(page.getByText('with trail-club')).toBeVisible();
	});
});
