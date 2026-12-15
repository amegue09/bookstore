import { randomBytes } from 'node:crypto'
import { createDb } from './config.js'
import { readFile } from 'node:fs/promises'
import { bookData } from './seed-data/books.js'

const db = createDb()
const bookBase = 900_000
const userBase = 910_000
const ratingBase = 920_000
const purchaseBase = 930_000
const reviews = [
  'A fun read',
  'Could not put it down',
  'Great characters',
  'Thoughtful and engaging',
  'Worth sharing'
]

const id = (base: number, index: number) => String(base + index)
const date = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month, day))

const loadBookCover = async (
  filename: string
): Promise<Buffer> => {
  try {
    const cover = await readFile(
      new URL(
        `./seed-data/covers/${filename}`,
        import.meta.url
      )
    )
    if (cover.length === 0) {
      throw new Error('Cover file is empty')
    }
    return cover
  } catch (error) {
    console.warn(`Using placeholder for ${filename}`)

    const placeholder = await readFile(
      new URL(
        './seed-data/covers/placeholder.png',
        import.meta.url
      )
    )

    if (placeholder.length === 0) {
      throw new Error('Placeholder image is empty')
    }
    return placeholder
  }
}

  try {
    // 1. Check that book data exists 
    if (bookData.length === 0){
      throw new Error('No books found in seed data.')
    }

    // 2. Prepare books BEFORE opening a transaction
    const books = await Promise.all(
        bookData.map(async (book, index) => ({
          id: id(bookBase, index),
          title: book.title,
          author: book.author,
          genre: book.genre,
          cost: book.cost,
          description: book.description,
          cover_img: await loadBookCover(book.coverFile),
          pg_count: book.pg_count,
          date_published: new Date(
            `${book.date_published}T00:00:00Z`
          ),
          date_added: new Date(),
          quantity: book.quantity,
          age_group: book.age_group
        }))
      );

      // 3. Determine which execution mode to use
    if (process.argv.includes('--validate')) {
        console.table(
          books.map((book) => ({
            id: book.id,
            title: book.title,
            cost: book.cost,
            quantity: book.quantity,
            imageBytes: book.cover_img.length
          }))
        )
        console.log(`Successfully loaded ${books.length} books.`)
        console.log('Validation complete. No records inserted.')

      } else {
          // 4. Open the db transaction
          await db.transaction().execute(async (trx) => {
            // Insert books
            await trx 
            .insertInto('books')
            .values(books)
            .onConflict((oc) => oc.column('id').doNothing())
            .execute()

      const users = Array.from({ length: 40 }, (_, index) => ({
        id: id(userBase, index),
        username: `sample_reader_${index + 1}`,
        first_name: null,
        last_name:null,
        password: randomBytes(24).toString('hex'),
        email: `sample_reader_${index + 1}@example.invalid`,
        dob: date(1970 + (index % 30), index % 12, (index % 28) + 1),
        address: `${100 + index} Fiction Lane, Sampletown`,
        created_at: date(2026, index % 10, (index % 28) + 1),
        deleted_at: null
      }))

      // Insert users
      await trx
        .insertInto('users')
        .values(users)
        .onConflict((oc) => oc.column('id').doNothing())
        .execute()

      // Generate ratings
      const ratings = Array.from({ length: 240 }, (_, index) => ({
        id: id(ratingBase, index),
        book_id: books[index % books.length].id,
        rating: 3 + (Math.floor(index / books.length) % 3),
        review: index % 4 === 0 ? null : reviews[index % reviews.length]
      }))

      // Insert ratings
      await trx
        .insertInto('ratings')
        .values(ratings)
        .onConflict((oc) => oc.column('id').doNothing())
        .execute()

      // Generate purchases
      const purchases = Array.from({ length: 100 }, (_, index) => {
        const book = books[index % books.length];
        return {
          id: id(purchaseBase, index),
          user_id: id(userBase, index % users.length),
          date: date(2026, index % 10, (index % 28) + 1),
          total: book.cost,
          items: JSON.stringify([{ book_id: book.id, quantity: 1 }])
        }
      })

      // Insert purchases
      await trx
        .insertInto('purchases')
        .values(purchases)
        .onConflict((oc) => oc.column('id').doNothing())
        .execute()
    })

    // 5. Only display this message in normal seed mode
    console.log(
      'Sample data ready:', `${bookData.length}`, 'books, 40 users, 240 ratings, 100 purchases.'
    )
  }

} catch (error) {
  console.error('Seeding failed:', error)
  process.exitCode = 1
} finally {
  await db.destroy()
}
