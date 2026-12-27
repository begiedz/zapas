import { API_PREFIX } from '@zapas/shared';
import axios from 'axios';
import { logger } from '@/lib/logger';

export const httpClient = axios.create({
  baseURL: API_PREFIX,
  timeout: 10_000,
});

httpClient.interceptors.request.use((config) => {
  logger.debug(
    `[HTTP] -> ${config.method?.toUpperCase()} ${httpClient.getUri(config)}`,
  );

  return config;
});

httpClient.interceptors.response.use(
  (response) => {
    logger.debug(
      `[HTTP] <- ${response.status} ${response.config.method?.toUpperCase()} ${httpClient.getUri(response.config)}`,
    );

    return response;
  },
  (error) => {
    if (axios.isAxiosError(error)) {
      logger.error(
        `[HTTP] <- ${error.response?.status ?? 'NETWORK_ERROR'} ${error.config?.method?.toUpperCase()} ${error.config ? httpClient.getUri(error.config) : ''}`,
      );
    }

    return Promise.reject(error);
  },
);
