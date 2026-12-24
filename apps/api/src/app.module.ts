import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { HealthController } from './health/health.controller';
import { getEnv } from './lib/env';

// https://docs.nestjs.com/data/drizzle#registering-the-database
@Module({
  imports: [
    DrizzleModule.forRoot({
      drizzle,
      connection: getEnv('DATABASE_URL'),
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
