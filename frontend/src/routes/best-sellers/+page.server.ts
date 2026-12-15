import type { PageServerLoad } from './$types';
import type { Book } from '#lib/types/book.ts';
import { PUBLIC_API_BASE_URL } from '$app/env/public';

export const load: PageServerLoad = async ({ fetch }) => {
  const response = await fetch(`${PUBLIC_API_BASE_URL}/books/best-sellers`);
  const books: Book [] = await response.json();
  const bookWithCovers = books.map((book) => ({
    ...book,
    coverUrl: `${PUBLIC_API_BASE_URL}/books/${book.id}/cover`
  }));
  return { bookWithCovers }; 
} 