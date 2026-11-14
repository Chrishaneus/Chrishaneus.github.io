import { error } from '@sveltejs/kit';
import { projects } from '#lib/content.ts';
import { relatedProjects } from '#lib/projects.ts';
import type { EntryGenerator, PageLoad } from './$types';

// One page per project, rendered at build time.
export const entries: EntryGenerator = () => projects.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const project = projects.find((candidate) => candidate.slug === params.slug);
	if (!project) error(404, 'There is no project here.');
	return { project, related: relatedProjects(projects, project) };
};
