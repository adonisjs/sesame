import { type Kysely, PostgresAdapter, sql } from 'kysely'

export async function up<DB>(db: Kysely<DB>): Promise<void> {
  const jsonType = db.getExecutor().adapter instanceof PostgresAdapter ? 'jsonb' : 'json'
  await db.schema
    .alterTable('oauth_clients')
    .addColumn('resources', jsonType, (column) => column.notNull().defaultTo(sql.raw("('[]')")))
    .execute()
}

export async function down<DB>(db: Kysely<DB>): Promise<void> {
  await db.schema.alterTable('oauth_clients').dropColumn('resources').execute()
}
