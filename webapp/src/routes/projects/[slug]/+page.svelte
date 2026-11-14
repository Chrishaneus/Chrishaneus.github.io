<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Calendar from '@lucide/svelte/icons/calendar';
	import Building from '@lucide/svelte/icons/building-2';
	import CodeXml from '@lucide/svelte/icons/code-xml';
	import Star from '@lucide/svelte/icons/star';
	import Tag from '@lucide/svelte/icons/tag';
	import { resolve } from '$app/paths';
	import ProjectCard from '#lib/components/project-card.svelte';
	import ProjectCover from '#lib/components/project-cover.svelte';
	import TagList from '#lib/components/tag-list.svelte';
	import { hostname, paragraphs } from '#lib/text.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const project = $derived(data.project);
</script>

<svelte:head>
	<title>{project.title}</title>
	<meta name="description" content={project.summary} />
</svelte:head>

<article>
	<a
		class="group inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 transition hover:text-accent dark:text-stone-400"
		href={resolve('/projects')}
	>
		<ArrowLeft class="size-4 transition group-hover:-translate-x-0.5" aria-hidden="true" />
		All projects
	</a>

	<header class="mt-8 max-w-3xl motion-safe:animate-rise">
		{#if project.featured}
			<p class="eyebrow flex items-center gap-1.5">
				<Star class="size-3.5 fill-current" aria-hidden="true" /> Featured project
			</p>
		{/if}
		<h1 class="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
			{project.title}
		</h1>
		<p class="mt-5 text-xl leading-relaxed text-stone-600 dark:text-stone-300">
			{project.summary}
		</p>
	</header>

	<ProjectCover
		slug={project.slug}
		title={project.title}
		class="mt-10 aspect-[3/1] max-h-80 w-full rounded-3xl shadow-lg shadow-stone-900/10 motion-safe:animate-rise motion-safe:[animation-delay:100ms]"
	/>

	<div class="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
		<div class="prose prose-lg max-w-none prose-stone dark:prose-invert">
			{#each paragraphs(project.body) as paragraph, index (index)}
				<p class="whitespace-pre-line">{paragraph}</p>
			{:else}
				<p class="text-stone-500">More details coming soon.</p>
			{/each}
		</div>

		<aside class="lg:sticky lg:top-24 lg:self-start" aria-label="Project details">
			<div class="card divide-y divide-stone-200 dark:divide-stone-800">
				<dl class="grid gap-5 p-5 text-sm">
					<div>
						<dt class="flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
							<Calendar class="size-3.5" aria-hidden="true" /> Year
						</dt>
						<dd class="mt-1 font-semibold tabular-nums">{project.year}</dd>
					</div>
					{#if project.organization}
						<div>
							<dt class="flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
								<Building class="size-3.5" aria-hidden="true" /> Organization
							</dt>
							<dd class="mt-1 font-semibold">{project.organization}</dd>
						</div>
					{/if}
					{#if project.tags.length}
						<div>
							<dt class="flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
								<Tag class="size-3.5" aria-hidden="true" /> Built with
							</dt>
							<dd class="mt-2"><TagList tags={project.tags} linked /></dd>
						</div>
					{/if}
				</dl>
				{#if project.liveUrl || project.repositories.length}
					<div class="grid gap-2 p-5">
						<!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
						{#if project.liveUrl}
							<a class="button w-full" href={project.liveUrl} rel="noopener">
								Visit {hostname(project.liveUrl)}
								<ArrowUpRight class="size-4" aria-hidden="true" />
							</a>
						{/if}
						{#each project.repositories as repository (repository.url)}
							<a class="button-secondary w-full" href={repository.url} rel="noopener">
								<CodeXml class="size-4" aria-hidden="true" />
								{project.repositories.length === 1 ? 'Source code' : repository.label}
							</a>
						{/each}
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</div>
				{/if}
			</div>
		</aside>
	</div>
</article>

{#if data.related.length}
	<section
		class="mt-20 border-t border-stone-200 pt-14 dark:border-stone-800"
		aria-labelledby="related"
	>
		<h2 id="related" class="text-2xl font-bold tracking-tight">More projects</h2>
		<ul class="mt-8 grid gap-6 md:grid-cols-2">
			{#each data.related as related (related.slug)}
				<li><ProjectCard project={related} /></li>
			{/each}
		</ul>
	</section>
{/if}
