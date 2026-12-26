import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { openAPI } from 'better-auth/plugins';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema.js';
import { getEnv } from '../lib/env.js';

export function createAuth(db: NodePgDatabase) {
  const origin = getEnv('APP_ORIGIN');
  const secret = getEnv('BETTER_AUTH_SECRET');

  // https://better-auth.com/docs/reference/options
  return betterAuth({
    appName: 'Zapas',
    baseURL: origin,
    secret: secret,
    trustedOrigins: [origin],
    database: drizzleAdapter(db, {
      provider: 'pg',
      schema,
      usePlural: true,
    }),
    advanced: { database: { generateId: 'uuid' } },
    emailAndPassword: { enabled: true, minPasswordLength: 12 },
    // https://better-auth.com/docs/plugins/open-api
    plugins: [openAPI({ disableDefaultReference: true })],
  });
}
