<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Star from '@lucide/svelte/icons/star';
	import { resolve } from '$app/paths';
	import ProjectCover from '#lib/components/project-cover.svelte';
	import TagList from '#lib/components/tag-list.svelte';
	import type { Project } from '#lib/types.ts';

	type Props = { project: Project };

	let { project }: Props = $props();
</script>

<article
	class="card group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/10 dark:hover:border-stone-700"
>
	<ProjectCover
		slug={project.slug}
		title={project.title}
		class="aspect-[16/7] transition duration-500 group-hover:scale-[1.03]"
	/>
	{#if project.featured}
		<span
			class="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur dark:bg-stone-950/80 dark:text-stone-100"
		>
			<Star class="size-3 fill-amber-400 text-amber-400" aria-hidden="true" /> Featured
		</span>
	{/if}
	<div class="relative flex flex-1 flex-col gap-3 bg-inherit p-5">
		<div class="flex items-start justify-between gap-3">
			<h3 class="text-lg leading-snug font-semibold">
				<a
					href={resolve('/projects/[slug]', { slug: project.slug })}
					class="group-hover:text-accent after:absolute after:inset-0"
				>
					{project.title}
				</a>
			</h3>
			<ArrowUpRight
				class="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
				aria-hidden="true"
			/>
		</div>
		{#if project.organization}
			<p class="-mt-2 text-xs font-medium text-stone-500 dark:text-stone-400">
				with {project.organization}
			</p>
		{/if}
		<p class="flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
			{project.summary}
		</p>
		<div class="flex items-center justify-between gap-3">
			<TagList tags={project.tags} />
			<span class="shrink-0 text-xs font-medium text-stone-500 tabular-nums dark:text-stone-400"
				>{project.year}</span
			>
		</div>
	</div>
</article>
