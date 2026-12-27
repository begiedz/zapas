import { AUTH_BASE_PATH } from '@zapas/shared';
import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({ basePath: AUTH_BASE_PATH });
