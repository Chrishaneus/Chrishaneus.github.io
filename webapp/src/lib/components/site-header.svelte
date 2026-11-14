<script lang="ts">
	import { resolve } from '$app/paths';
	import ThemeToggle from '#lib/components/theme-toggle.svelte';
	import { initials } from '#lib/cover.ts';

	type Props = {
		/** The portfolio owner's name, shown as the home link. */
		name: string;
		/** The current path, to mark the section you're in. */
		pathname: string;
	};

	let { name, pathname }: Props = $props();

	const links = $derived([
		{ href: resolve('/'), label: 'Home', current: pathname === resolve('/') },
		{
			href: resolve('/projects'),
			label: 'Projects',
			current: pathname.startsWith(resolve('/projects'))
		}
	]);
</script>

<header
	class="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-lg dark:border-stone-800/70 dark:bg-stone-950/75"
>
	<div
		class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5 sm:px-6"
	>
		<a
			href={resolve('/')}
			class="group flex items-center gap-2.5 py-1 font-semibold tracking-tight"
		>
			<span
				class="grid size-8 place-items-center rounded-lg bg-stone-900 text-xs font-bold text-white transition group-hover:bg-accent dark:bg-white dark:text-stone-900 dark:group-hover:bg-accent"
				aria-hidden="true">{initials(name)}</span
			>
			<span>{name}</span>
		</a>
		<div class="-mx-2 flex items-center gap-1 sm:mx-0">
			<nav aria-label="Main">
				<ul class="flex items-center gap-0.5 text-sm">
					{#each links as link (link.label)}
						<li>
							<a
								href={link.href}
								aria-current={link.current ? 'page' : undefined}
								class="relative rounded-md px-2.5 py-2 font-medium text-stone-600 transition hover:text-stone-900 aria-[current=page]:text-stone-900 sm:px-3 dark:text-stone-400 dark:hover:text-white dark:aria-[current=page]:text-white"
							>
								{link.label}
								{#if link.current}
									<span
										class="absolute inset-x-2.5 -bottom-[11px] h-0.5 rounded-full bg-accent sm:inset-x-3"
										aria-hidden="true"
									></span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
			<span class="mx-1 h-5 w-px bg-stone-200 dark:bg-stone-800" aria-hidden="true"></span>
			<ThemeToggle />
		</div>
	</div>
</header>
