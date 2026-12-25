import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { HealthController } from './health/health.controller';
import { getEnv } from './lib/env';

// https://docs.nestjs.com/data/drizzle#registering-the-database
@Module({
  imports: [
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
  ],
  controllers: [HealthController],
})
export class AppModule {}
