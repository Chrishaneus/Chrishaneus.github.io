<script lang="ts">
	import '@fontsource-variable/inter';
	import './layout.css';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import favicon from '#lib/assets/favicon.svg';
	import ProfileLinks from '#lib/components/profile-links.svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import { page } from '$app/state';
	import { contactUrl, profile } from '#lib/content.ts';

	let { children } = $props();

	// The "get in touch" band, everywhere except error pages.
	const invite = $derived(page.status < 400);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main"
	class="sr-only z-50 rounded-lg bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
	>Skip to content</a
>

<div class="flex min-h-screen flex-col overflow-x-clip">
	<SiteHeader name={profile.name} pathname={page.url.pathname} />
	<main id="main" class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
		{@render children()}
	</main>

	{#if invite}
		<section class="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="invite">
			<div
				class="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-12 text-white sm:px-12 dark:bg-stone-900 dark:ring-1 dark:ring-stone-800"
			>
				<div
					class="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-teal-500/30 blur-3xl"
					aria-hidden="true"
				></div>
				<div
					class="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
				>
					<div>
						<h2 id="invite" class="text-2xl font-bold tracking-tight sm:text-3xl">
							Have a project in mind?
						</h2>
						<p class="mt-2 max-w-xl text-stone-300">
							I'm open to new work and happy to talk ideas through. Get in touch and I'll reply
							within a couple of days.
						</p>
					</div>
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external link -->
					<a
						class="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:bg-teal-100"
						href={contactUrl}
						rel="noopener"
					>
						Start a conversation <ArrowRight class="size-4" aria-hidden="true" />
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				</div>
			</div>
		</section>
	{/if}

	<footer class="border-t border-stone-200/70 dark:border-stone-800/70">
		<div
			class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-stone-400"
		>
			<div>
				<p class="font-medium text-stone-800 dark:text-stone-200">{profile.name}</p>
				<p class="mt-0.5">{profile.headline}</p>
			</div>
			<div class="flex flex-col gap-3 sm:items-end">
				<nav aria-label="Elsewhere">
					<ProfileLinks links={profile.links} variant="list" />
				</nav>
				<p>© {new Date().getFullYear()} {profile.name}</p>
			</div>
		</div>
	</footer>
</div>

<style>
	/* The footer's links sit in a row; ProfileLinks lays the list out as a column by default. */
	footer :global(nav ul) {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
	}
</style>
