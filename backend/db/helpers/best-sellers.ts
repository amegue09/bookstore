import { sql, type Kysely } from 'kysely'
import type { DB } from '../generated.js'

export function getBestSellers(db: Kysely<DB>) {
  const { count } = db.fn
  return db
  .selectFrom('books')
  .innerJoin('ratings', 'ratings.book_id', 'books.id')
  .select(['books.id', 'books.title', 'books.author', count('ratings.rating').as('5rating_count') ])
  .whereRef('books.id', '=', 'ratings.book_id')
  .where('ratings.rating', '=', 5)
  .groupBy('books.id')
  .having(count('ratings.rating'), '>=', 3)
  .limit(10)
  .execute()
}
