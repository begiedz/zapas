import path from 'node:path';
import { API_PREFIX } from '@zapas/shared';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /**
   * Allows outside devices to access the Next.js dev server over the local network
   *
   * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
   */
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGIN
    ? [process.env.ALLOWED_DEV_ORIGIN]
    : [],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,

  // https://nextjs.org/docs/app/api-reference/config/next-config-js/output
  ...(process.env.DOCKER_BUILD === 'true' && {
    output: 'standalone',
    outputFileTracingRoot: path.join(import.meta.dirname, '../..'),
  }),

  // https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites
  async rewrites() {
    const apiUrl =
      process.env.API_URL ??
      (process.env.NODE_ENV === 'development'
        ? 'http://localhost:3001'
        : undefined);

    if (!apiUrl) {
      return [];
    }

    const source = `${API_PREFIX}/:path*`;
    return [
      {
        source,
        destination: `${apiUrl}${source}`,
      },
    ];
  },

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default withNextIntl(nextConfig);
