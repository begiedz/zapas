import { boolean, snakeCase, text, timestamp, uuid } from 'drizzle-orm/pg-core';

// https://orm.drizzle.team/docs/get-started/postgresql-new#step-4---create-a-table
// https://orm.drizzle.team/docs/v0-v1-changes#new-casing-api
export const users = snakeCase.table('users', {
  id: uuid().defaultRandom().primaryKey(),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
