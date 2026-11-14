<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Sparkles from '@lucide/svelte/icons/sparkles';
	import { resolve } from '$app/paths';
	import ProfileLinks from '#lib/components/profile-links.svelte';
	import ProjectCard from '#lib/components/project-card.svelte';
	import { contactUrl, profile, projects } from '#lib/content.ts';
	import { initials } from '#lib/cover.ts';
	import { portfolioStats, sortedProjects } from '#lib/projects.ts';
	import { paragraphs } from '#lib/text.ts';

	const featured = sortedProjects(projects).filter((project) => project.featured);
	// Every project, not just the featured ones.
	const stats = portfolioStats(projects);
</script>

<svelte:head>
	<title>{profile.name} · {profile.headline}</title>
	<meta name="description" content={profile.headline} />
</svelte:head>

<section class="relative -mt-4 pb-14 sm:pb-20">
	<!-- soft glow and grid behind the hero -->
	<div class="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[34rem]" aria-hidden="true">
		<div
			class="absolute top-0 left-1/4 size-[28rem] rounded-full bg-teal-300/30 blur-3xl dark:bg-teal-500/15"
		></div>
		<div
			class="absolute top-20 right-0 size-[22rem] rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-500/10"
		></div>
		<div
			class="absolute inset-0 bg-[linear-gradient(to_right,rgb(120_113_108/0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgb(120_113_108/0.12)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] bg-[size:44px_44px]"
		></div>
	</div>

	<div class="grid items-center gap-12 pt-6 lg:grid-cols-[1.4fr_1fr] lg:pt-12">
		<div class="motion-safe:animate-rise">
			<p
				class="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium text-stone-600 backdrop-blur dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300"
			>
				<span class="relative flex size-2">
					<span
						class="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping"
					></span>
					<span class="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
				</span>
				Available for new projects
			</p>
			<h1 class="mt-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
				{profile.name}
			</h1>
			<p
				class="mt-5 max-w-2xl text-xl leading-relaxed text-balance text-stone-600 sm:text-2xl dark:text-stone-300"
			>
				{profile.headline}
			</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<a class="button px-5 py-3" href={resolve('/projects')}>
					See my work <ArrowRight class="size-4" aria-hidden="true" />
				</a>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external link -->
				<a class="button-secondary px-5 py-3" href={contactUrl} rel="noopener">Get in touch</a>
			</div>
		</div>

		<aside
			class="card relative p-6 motion-safe:animate-rise motion-safe:[animation-delay:120ms] sm:p-8"
			aria-label="At a glance"
		>
			<div class="flex items-center gap-4">
				<div
					class="cover grid size-16 shrink-0 place-items-center rounded-2xl text-xl font-bold text-white shadow-inner"
					style:--hue="175"
					aria-hidden="true"
				>
					{initials(profile.name)}
				</div>
				<div class="min-w-0">
					<p class="truncate font-semibold">{profile.name}</p>
					{#if profile.location}
						<p class="mt-0.5 flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400">
							<MapPin class="size-3.5" aria-hidden="true" />
							{profile.location}
						</p>
					{/if}
				</div>
			</div>
			<dl
				class="mt-6 grid grid-cols-3 divide-x divide-stone-200 rounded-xl border border-stone-200 bg-stone-50 text-center dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-950/50"
			>
				{#each [{ value: stats.projects, label: 'Projects' }, { value: stats.technologies, label: 'Technologies' }, { value: stats.years, label: stats.years === 1 ? 'Year' : 'Years' }] as stat (stat.label)}
					<div class="flex flex-col px-2 py-4">
						<dt class="text-xs text-stone-500 dark:text-stone-400">{stat.label}</dt>
						<dd class="order-first text-2xl font-bold tabular-nums">{stat.value}</dd>
					</div>
				{/each}
			</dl>
			{#if profile.links.length}
				<div class="mt-6"><ProfileLinks links={profile.links} /></div>
			{/if}
		</aside>
	</div>
</section>

<section class="py-14 sm:py-20" aria-labelledby="featured">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<p class="eyebrow">Selected work</p>
			<h2 id="featured" class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
				Featured projects
			</h2>
		</div>
		<a
			class="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
			href={resolve('/projects')}
		>
			All projects
			<ArrowRight class="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
		</a>
	</div>
	{#if featured.length}
		<ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each featured as project (project.slug)}
				<li><ProjectCard {project} /></li>
			{/each}
		</ul>
	{:else}
		<p class="mt-8 text-stone-600 dark:text-stone-300">Nothing featured yet.</p>
	{/if}
</section>

{#if profile.bio || profile.skills.length}
	<section
		class="grid gap-10 border-t border-stone-200 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr] dark:border-stone-800"
		aria-labelledby="about"
	>
		<div>
			<p class="eyebrow">About</p>
			<h2 id="about" class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">A bit about me</h2>
		</div>
		<div>
			<div class="space-y-5 text-lg leading-relaxed text-stone-700 dark:text-stone-300">
				{#each paragraphs(profile.bio) as paragraph, index (index)}
					<p>{paragraph}</p>
				{/each}
			</div>
			{#if profile.skills.length}
				<h3
					class="mt-10 flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100"
				>
					<Sparkles class="size-4 text-accent" aria-hidden="true" /> What I work with
				</h3>
				<ul class="mt-4 flex flex-wrap gap-2" aria-label="Skills">
					{#each profile.skills as skill (skill)}
						<li
							class="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900"
						>
							{skill}
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</section>
{/if}
