import { defineConfig } from 'drizzle-kit';
import { getEnv } from './src/lib/env.js';

// https://orm.drizzle.team/docs/get-started/postgresql-new#step-5---setup-drizzle-config-file
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: getEnv('DATABASE_URL'),
  },
});
