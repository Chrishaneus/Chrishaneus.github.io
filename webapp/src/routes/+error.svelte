<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Not found' : 'Something went wrong'}</title>
</svelte:head>

<section class="mx-auto max-w-lg py-16 text-center sm:py-24">
	<p
		class="bg-gradient-to-br from-teal-500 to-amber-400 bg-clip-text text-8xl font-black tracking-tighter text-transparent"
	>
		{page.status}
	</p>
	<h1 class="mt-4 text-3xl font-bold tracking-tight">
		{page.status === 404 ? 'Page not found' : 'Something went wrong'}
	</h1>
	<p class="mt-4 text-stone-600 dark:text-stone-300">
		{page.error?.message ?? 'Please try again in a moment.'}
	</p>
	<a class="button mt-8" href={resolve('/')}>
		<ArrowLeft class="size-4" aria-hidden="true" /> Back to the home page
	</a>
</section>
