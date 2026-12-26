import { randomUUID } from 'node:crypto';

export function createUserFixture() {
  return {
    name: 'Test User',
    email: `${randomUUID()}@example.com`,
    password: 'TestPassword123!',
  };
}
