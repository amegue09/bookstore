import { sql, type Kysely } from 'kysely'

export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .alterTable('books')
    .alterColumn('cost', (col) => col.setDataType(sql`numeric(10,2)`))
    .execute()

  await db.schema
    .alterTable('books')
    .addCheckConstraint('books_quantity_check', sql `quantity >= 0`)
    .execute()

  await db.schema
    .alterTable('books')
    .addCheckConstraint('books_page_count_check', sql `pg_count > 0`)
    .execute()

  await db.schema
    .alterTable('books')
    .addCheckConstraint('books_cost_check', sql  `cost >= 0`)

  await db.schema
    .alterTable('purchases')
    .alterColumn('total', (col) => col.setDataType(sql `numeric(10,2)`))
    .execute()
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema
    .alterTable('books')
    .dropConstraint('books_quantity_check')
    .execute()

  await db.schema 
    .alterTable('books')
    .dropConstraint('books_page_count_check')
    .execute()  

  await db.schema
    .alterTable('books')
    .dropConstraint('books_cost_check')
    .execute()

  await db.schema
    .alterTable('books')
    .alterColumn('cost', (col) => col.setDataType(sql`money`))
    .execute()

  await db.schema
    .alterTable('purchases')
    .alterColumn('total', (col) => col.setDataType(sql `money`))
}