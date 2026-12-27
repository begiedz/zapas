import { HEALTH_PATH, type HealthResponse } from '@zapas/shared';
import { httpClient } from '@/lib/http-client';

export async function getHealth() {
  const { data } = await httpClient.get<HealthResponse>(HEALTH_PATH);
  return data;
}
