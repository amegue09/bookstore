import type { PageServerLoad } from './$types';
import type { Book } from '#lib/types/book.ts';
import { PUBLIC_API_BASE_URL } from '$app/env/public';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ fetch, params }) => {
  const bookResponse = await fetch(`${PUBLIC_API_BASE_URL}/books/${params.id}`);
  const bookCover = `${PUBLIC_API_BASE_URL}/books/${params.id}/cover`;
  if (bookResponse.status === 404) {
    return error(404, 'Book not found')
  }
  const book: Book = await bookResponse.json();
  return { book, bookCover }
};