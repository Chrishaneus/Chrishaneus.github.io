<script lang="ts">
	import { resolve } from '$app/paths';

	type Props = { tags: string[]; linked?: boolean };

	let { tags, linked = false }: Props = $props();
</script>

{#if tags.length}
	<ul class="flex flex-wrap gap-1.5" aria-label="Tags">
		{#each tags as tag (tag)}
			<li>
				{#if linked}
					<a class="tag hover:underline" href={resolve(`/projects?tag=${encodeURIComponent(tag)}`)}
						>{tag}</a
					>
				{:else}
					<span class="tag">{tag}</span>
				{/if}
			</li>
		{/each}
	</ul>
{/if}
