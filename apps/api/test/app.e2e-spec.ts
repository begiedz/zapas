import { Test } from '@nestjs/testing';
import { API_PREFIX } from '@zapas/shared';
import request from 'supertest';
import { HealthController } from '../src/health/health.controller.js';

describe('HealthController (e2e)', () => {
  it('GET /api/health returns status ok', async () => {
    const module = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    const app = module.createNestApplication();
    app.setGlobalPrefix(API_PREFIX);
    await app.init();

    try {
      await request(app.getHttpServer())
        .get('/api/health')
        .expect(200)
        .expect({ status: 'ok' });
    } finally {
      await app.close();
    }
  });
});
