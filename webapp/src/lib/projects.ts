import type { Project } from '#lib/types.ts';

/** Every tag used by the projects, most used first, then alphabetically. */
export function tagCounts(projects: Project[]): { tag: string; count: number }[] {
	const counts = new Map<string, number>();
	for (const tag of projects.flatMap((project) => project.tags)) {
		counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts]
		.map(([tag, count]) => ({ tag, count }))
		.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function withTag(projects: Project[], tag: string | null): Project[] {
	return tag ? projects.filter((project) => project.tags.includes(tag)) : projects;
}

/** The numbers on the home page. `years` counts from the oldest project to the newest, inclusive. */
export function portfolioStats(projects: Project[]) {
	const years = projects.map((project) => project.year).filter(Boolean);
	return {
		projects: projects.length,
		technologies: new Set(projects.flatMap((project) => project.tags)).size,
		years: years.length ? Math.max(...years) - Math.min(...years) + 1 : 0
	};
}

/** Up to `count` other projects, those sharing the most tags first, then the newest. */
export function relatedProjects(projects: Project[], current: Project, count = 2): Project[] {
	const shared = (project: Project) =>
		project.tags.filter((tag) => current.tags.includes(tag)).length;
	return projects
		.filter((project) => project.slug !== current.slug)
		.map((project) => ({ project, shared: shared(project) }))
		.sort((a, b) => b.shared - a.shared || b.project.year - a.project.year)
		.slice(0, count)
		.map(({ project }) => project);
}

/** Featured first, then newest first; the order the site lists projects in. */
export function sortedProjects(projects: Project[]): Project[] {
	return [...projects].sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year);
}
