import { Controller, Get, type INestApplication } from '@nestjs/common';
import request from 'supertest';
import { getEnv } from '../src/lib/env.js';
import { createUserFixture } from './fixtures/user.fixture.js';
import { createTestApp } from './helpers/create-test-app.js';

// Provides protected endpoint without business controllers
@Controller()
class PrivateController {
  @Get('private')
  privateRoute() {
    return { ok: true };
  }
}

describe('Auth (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createTestApp([PrivateController]);
  });

  afterAll(async () => {
    await app?.close();
  });

  // Preserve session cookies and configure the trusted origin
  // https://github.com/ladjs/supertest
  const createClient = () =>
    request.agent(app.getHttpServer()).set('Origin', getEnv('APP_ORIGIN'));

  async function registerUser() {
    const client = createClient();
    const user = createUserFixture();

    await client.post('/api/auth/sign-up/email').send(user).expect(200);

    return { client, user };
  }

  describe('Protected routes', () => {
    it('rejects unauthenticated requests', async () => {
      await createClient().get('/api/private').expect(401);
    });

    it('allows authenticated requests', async () => {
      const { client } = await registerUser();

      await client.get('/api/private').expect(200);
    });
  });

  describe('POST /api/auth/sign-up/email', () => {
    it('registers a user and creates a session', async () => {
      const { client, user } = await registerUser();

      const session = await client.get('/api/auth/get-session').expect(200);

      expect(session.body.user.email).toBe(user.email);
    });

    it('rejects duplicate email addresses', async () => {
      const { user } = await registerUser();

      await createClient()
        .post('/api/auth/sign-up/email')
        .send(user)
        .expect(422);
    });
  });

  describe('POST /api/auth/sign-in/email', () => {
    it('authenticates valid credentials', async () => {
      const { user } = await registerUser();
      const client = createClient();

      await client
        .post('/api/auth/sign-in/email')
        .send({
          email: user.email,
          password: user.password,
        })
        .expect(200);

      await client.get('/api/private').expect(200);
    });

    it('rejects invalid credentials', async () => {
      const { user } = await registerUser();

      await createClient()
        .post('/api/auth/sign-in/email')
        .send({
          email: user.email,
          password: 'WrongPassword123!',
        })
        .expect(401);
    });
  });

  describe('POST /api/auth/sign-out', () => {
    it('invalidates the current session', async () => {
      const { client } = await registerUser();

      await client.post('/api/auth/sign-out').send({}).expect(200);
      await client.get('/api/private').expect(401);
    });
  });
});
