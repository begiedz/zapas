import { httpClient } from '@/lib/http-client';

interface HealthResponse {
  status: string;
}

export async function getHealth() {
  const { data } = await httpClient.get<HealthResponse>('/health');
  return data;
}
