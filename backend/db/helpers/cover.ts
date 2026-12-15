import { sql, type Kysely } from 'kysely'
import type { DB } from '../generated.js'

export function getBookCoverById(db: Kysely<DB>, id: string) {
  return db.selectFrom('books').select('cover_img').where('id', '=', id).executeTakeFirst()
}