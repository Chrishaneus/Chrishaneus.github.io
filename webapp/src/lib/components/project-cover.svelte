<script lang="ts">
	// Decorative: the title is always shown next to it, so screen readers skip it.
	import { coverHue, initials } from '#lib/cover.ts';

	type Props = { slug: string; title: string; class?: string };

	let { slug, title, class: className = '' }: Props = $props();
</script>

<div
	class={['cover relative overflow-hidden', className]}
	style:--hue={coverHue(slug)}
	aria-hidden="true"
	data-testid="project-cover"
>
	<div class="cover-grid absolute inset-0"></div>
	<span
		class="absolute right-5 bottom-3 text-6xl font-black tracking-tighter text-white/85 mix-blend-overlay select-none"
	>
		{initials(title)}
	</span>
</div>
