import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('getHealth should return status ok', () => {
    const controller = new HealthController();

    expect(controller.getHealth()).toEqual({ status: 'ok' });
  });
});
