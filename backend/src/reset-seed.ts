import { createDb } from './config.js'

const db = createDb()

try {
  await db.transaction().execute(async (trx) => {
    await trx
      .deleteFrom('purchases')
      .where('id', '>=', '930000')
      .where('id', '<=', '930099')
      .execute()

    await trx
      .deleteFrom('ratings')
      .where('id', '>=', '920000')
      .where('id', '<=', '920239')
      .execute()

    await trx
      .deleteFrom('books')
      .where('id', '>=', '900000')
      .where('id', '<=', '900119')
      .execute()
  })

  console.log('Mock inventory successfully removed.')
} catch (error) {
  console.error('Failed to reset seed data:', error)
  process.exitCode = 1
} finally {
  await db.destroy()
}