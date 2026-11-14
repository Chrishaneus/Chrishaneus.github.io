<script lang="ts">
	import Monitor from '@lucide/svelte/icons/monitor';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import { onMount } from 'svelte';
	import { applyTheme, currentTheme, nextTheme, type Theme } from '#lib/theme.ts';

	// Pages are prerendered with `system`; the saved theme is only known in the browser.
	let current: Theme = $state('system');
	onMount(() => {
		current = currentTheme();
	});

	const labels: Record<Theme, string> = {
		system: 'System theme',
		light: 'Light theme',
		dark: 'Dark theme'
	};
</script>

<button
	type="button"
	class="inline-flex size-9 items-center justify-center rounded-lg text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"
	aria-label="{labels[current]}, switch to {labels[nextTheme(current)].toLowerCase()}"
	title={labels[current]}
	onclick={() => {
		current = nextTheme(current);
		applyTheme(current);
	}}
>
	{#if current === 'light'}
		<Sun class="size-[18px]" />
	{:else if current === 'dark'}
		<Moon class="size-[18px]" />
	{:else}
		<Monitor class="size-[18px]" />
	{/if}
</button>
