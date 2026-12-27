import type { Type } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { API_PREFIX } from '@zapas/shared';
import { AppModule } from '../../src/app.module.js';

/**
 *  Reuse application creation across E2E tests.
 *
 *  @see https://docs.nestjs.com/fundamentals/testing#end-to-end-testing
 */
export async function createTestApp(controllers: Type[] = []) {
  const module = await Test.createTestingModule({
    imports: [AppModule],
    controllers,
  }).compile();

  const app = module.createNestApplication({ bodyParser: false });
  app.setGlobalPrefix(API_PREFIX);

  await app.init();

  return app;
}
