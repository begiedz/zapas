import { Module } from '@nestjs/common';
import { DrizzleModule, getDrizzleToken } from '@nestjs/drizzle';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { createAuth } from './auth/auth.js';
import { HealthController } from './health/health.controller.js';
import { getEnv } from './lib/env.js';

// https://docs.nestjs.com/data/drizzle#registering-the-database
@Module({
  imports: [
    // Database initialization requires awaiting migrations thats why forRootAsync()
    // https://docs.nestjs.com/data/drizzle#async-configuration
    DrizzleModule.forRootAsync({
      useFactory: async () => {
        const db = drizzle(getEnv('DATABASE_URL'));

        // Apply pending migrations at runtime before the application starts
        // https://docs.nestjs.com/data/drizzle#migrations
        // Option 4: https://orm.drizzle.team/docs/migrations
        await migrate(db, {
          migrationsFolder: './drizzle',
        });

        return { db };
      },
    }),
    // https://docs.nestjs.com/fundamentals/dynamic-modules
    // Use async configuration to reuse the Drizzle instance managed by Nest
    // Ensures that database migrations are completed before Better Auth is initialized
    AuthModule.forRootAsync({
      inject: [getDrizzleToken()],
      useFactory: (db: NodePgDatabase) => ({
        auth: createAuth(db),
        // Manage CORS centrally in main.ts
        disableTrustedOriginsCors: true,
      }),
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
