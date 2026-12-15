<script lang="ts">
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<article class="mx-auto max-w-3xl px-6 py-12 sm:py-16">
  <header> 
    <img class="w-40 rounded-md shadow-md sm:w-48" src={data.bookCover} alt={data.book.title}/>
    <h1 class="text-3xl font-bold leading-tight text-espresso sm:text-5xl">{data.book.title}</h1>
    <p class="mt-2 text-lg font-medium text-burgundy">{data.book.author}</p>
    <p class="mt-2 text-lg font-medium">${data.book.cost}</p>
    {#if data.book.quantity === 0} 
      <p class="mt-2 text-lg text-sm text-burgundy">Out of Stock</p>
    {:else}
      <p class="mt-2 text-lg text-sm text-burgundy">
        {data.book.quantity} in stock
      </p>
    {/if}
  </header>
  <p class = "mt-6 border-t border-caramel/30 pt-6 text-base leading-relaxed sm:text-lg">{data.book.description}</p>
  <p class = "pt-3 text-base text-sm leading-relaxed sm:text-lg">{data.book.pg_count} pages</p>
</article>
