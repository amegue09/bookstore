<script lang="ts">
  import type { PageProps } from './$types';
  import BookCard from '../../lib/components/BookCard.svelte';

  let { data }: PageProps = $props();
</script>

<h1 class="p-4 font-heading text-xl">The Hunny Pot's Best Sellers</h1>
<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
	{#each data.bookWithCovers as book }
		<BookCard book={book} />
	{/each}
</ul>