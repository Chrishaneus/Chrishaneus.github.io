<script lang="ts">
	// The profile's links with an icon each. They're external, so they don't go through resolve().
	import CodeXml from '@lucide/svelte/icons/code-xml';
	import Globe from '@lucide/svelte/icons/globe';
	import Mail from '@lucide/svelte/icons/mail';
	import UserRound from '@lucide/svelte/icons/user-round';
	import type { Link } from '#lib/types.ts';

	type Props = { links: Link[]; variant?: 'icons' | 'list' };

	let { links, variant = 'icons' }: Props = $props();

	function iconFor(url: string) {
		if (url.startsWith('mailto:')) return Mail;
		if (/github|gitlab|bitbucket|codeberg/.test(url)) return CodeXml;
		if (/linkedin|twitter|x\.com|bsky|mastodon/.test(url)) return UserRound;
		return Globe;
	}
</script>

{#if links.length}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- external links -->
	<ul class={variant === 'icons' ? 'flex flex-wrap gap-2' : 'grid gap-2'}>
		{#each links as link (link.url)}
			{@const Icon = iconFor(link.url)}
			<li>
				{#if variant === 'icons'}
					<a
						href={link.url}
						rel="me noopener"
						class="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition hover:border-accent hover:text-accent dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200"
					>
						<Icon class="size-4" aria-hidden="true" />
						{link.label}
					</a>
				{:else}
					<a
						href={link.url}
						rel="me noopener"
						class="inline-flex items-center gap-2 text-sm text-stone-600 transition hover:text-accent dark:text-stone-400"
					>
						<Icon class="size-4" aria-hidden="true" />
						{link.label}
					</a>
				{/if}
			</li>
		{/each}
	</ul>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{/if}
