import { randomBytes } from 'node:crypto';

process.env.APP_ORIGIN = 'http://localhost:3000';
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:55432/zapas_test';
process.env.BETTER_AUTH_SECRET = randomBytes(32).toString('hex');
