import { describe, expect, it } from 'vitest';
import type { Project } from '#lib/types.ts';
import { portfolioStats, relatedProjects, tagCounts, withTag, sortedProjects } from './projects.ts';

function project(id: number, tags: string[]): Project {
	return {
		slug: `p${id}`,
		title: `P${id}`,
		summary: '',
		body: '',
		tags,
		organization: '',
		repositories: [],
		liveUrl: '',
		featured: false,
		year: 2025
	};
}

const projects = [project(1, ['svelte', 'python']), project(2, ['python']), project(3, ['go'])];

describe('tagCounts', () => {
	it('lists tags by use, then alphabetically', () => {
		expect(tagCounts(projects)).toEqual([
			{ tag: 'python', count: 2 },
			{ tag: 'go', count: 1 },
			{ tag: 'svelte', count: 1 }
		]);
	});
});

describe('withTag', () => {
	it('keeps only projects with the tag', () => {
		expect(withTag(projects, 'python').map((item) => item.slug)).toEqual(['p1', 'p2']);
		expect(withTag(projects, 'rust')).toEqual([]);
	});

	it('keeps everything without a tag', () => {
		expect(withTag(projects, null)).toBe(projects);
	});
});

describe('portfolioStats', () => {
	it('counts projects, distinct tags and the years they span', () => {
		const spread = [
			{ ...project(1, ['a', 'b']), year: 2021 },
			{ ...project(2, ['b']), year: 2025 }
		];
		expect(portfolioStats(spread)).toEqual({ projects: 2, technologies: 2, years: 5 });
	});

	it('is all zeros without projects', () => {
		expect(portfolioStats([])).toEqual({ projects: 0, technologies: 0, years: 0 });
	});
});

describe('relatedProjects', () => {
	it('prefers shared tags, then newer projects, and leaves out the current one', () => {
		const current = project(1, ['svelte', 'python']);
		const candidates = [
			current,
			{ ...project(2, ['go']), year: 2026 },
			{ ...project(3, ['python']), year: 2020 },
			{ ...project(4, ['svelte', 'python']), year: 2019 }
		];
		expect(relatedProjects(candidates, current).map((item) => item.slug)).toEqual(['p4', 'p3']);
		expect(relatedProjects(candidates, current, 3).map((item) => item.slug)).toEqual([
			'p4',
			'p3',
			'p2'
		]);
	});
});

describe('sortedProjects', () => {
	it('puts featured projects first, then the newest', () => {
		const mixed = [
			{ ...project(1, []), year: 2026 },
			{ ...project(2, []), year: 2022, featured: true },
			{ ...project(3, []), year: 2024, featured: true }
		];
		expect(sortedProjects(mixed).map((item) => item.slug)).toEqual(['p3', 'p2', 'p1']);
	});
});
