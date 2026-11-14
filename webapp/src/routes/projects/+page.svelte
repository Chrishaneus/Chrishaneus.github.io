<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import ProjectCard from '#lib/components/project-card.svelte';
	import { projects as unsorted } from '#lib/content.ts';
	import { sortedProjects, tagCounts, withTag } from '#lib/projects.ts';

	const projects = sortedProjects(unsorted);
	const tags = tagCounts(projects);

	// The page is prerendered without a query string, so `?tag=` is read in the browser once it loads.
	// Without JavaScript the tag links still work; they just show every project.
	let hydrated = $state(false);
	onMount(() => {
		hydrated = true;
	});
	const tag = $derived(hydrated ? page.url.searchParams.get('tag') : null);
	const shown = $derived(withTag(projects, tag));
	const chip =
		'flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 font-medium text-stone-700 shadow-sm transition hover:border-stone-300 hover:text-stone-900 aria-[current=page]:border-stone-900 aria-[current=page]:bg-stone-900 aria-[current=page]:text-white dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:text-white dark:aria-[current=page]:border-white dark:aria-[current=page]:bg-white dark:aria-[current=page]:text-stone-900';
</script>

<svelte:head>
	<title>Projects{tag ? ` tagged ${tag}` : ''}</title>
</svelte:head>

<header class="max-w-2xl">
	<p class="eyebrow">Portfolio</p>
	<h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
	<p class="mt-4 text-lg text-stone-600 dark:text-stone-300">
		Things I've built, favourites and newest first. Pick a technology to narrow it down.
	</p>
</header>

{#if tags.length}
	<nav class="mt-10" aria-label="Filter by tag">
		<ul class="flex flex-wrap gap-2 text-sm">
			<li>
				<a href={resolve('/projects')} aria-current={tag ? undefined : 'page'} class={chip}
					>All <span class="text-xs opacity-60">{projects.length}</span></a
				>
			</li>
			{#each tags as { tag: name, count } (name)}
				<li>
					<a
						href={resolve(`/projects?tag=${encodeURIComponent(name)}`)}
						aria-current={tag === name ? 'page' : undefined}
						class={chip}>{name} <span class="text-xs opacity-60">{count}</span></a
					>
				</li>
			{/each}
		</ul>
	</nav>
{/if}

{#if shown.length}
	<p class="sr-only" aria-live="polite">
		{shown.length}
		{shown.length === 1 ? 'project' : 'projects'}{tag ? ` tagged ${tag}` : ''}
	</p>
	<ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
		{#each shown as project (project.slug)}
			<li><ProjectCard {project} /></li>
		{/each}
	</ul>
{:else}
	<div
		class="mt-8 rounded-2xl border border-dashed border-stone-300 px-6 py-16 text-center dark:border-stone-700"
	>
		<p class="font-medium">
			{tag ? `No projects are tagged “${tag}”.` : 'No projects yet.'}
		</p>
		{#if tag}
			<a class="mt-3 inline-block text-sm font-semibold text-accent" href={resolve('/projects')}
				>Show all projects</a
			>
		{/if}
	</div>
{/if}
