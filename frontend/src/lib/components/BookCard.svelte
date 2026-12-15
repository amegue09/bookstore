<script lang="ts">
  import type { Book } from '#lib/types/book.ts';

  type bookWithCover = Book & { coverUrl: string}
  let { book }: { book: bookWithCover } = $props();


</script>

<li class="rounded-lg border bg-cream p-4">
  <img class="w-40 rounded-md sm:w-48 aspect-[2/3] object-cover" src={ book.coverUrl } alt=""/>
  <h2 class="font-heading text-xl font-semibold text-espresso">
    <a href="/books/{book.id}">{book.title}</a>
  </h2>
  <p class="mt-1 text-sm text-burgundy">{book.author}</p>
</li>


