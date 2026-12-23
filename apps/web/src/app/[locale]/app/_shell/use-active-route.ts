'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { appPrefix } from '@/config/routes';

/**
 * Resolves the active application route from the current layout segment.
 *
 * @see https://nextjs.org/docs/app/api-reference/functions/use-selected-layout-segment
 */
export function useActiveRoute() {
  const segment = useSelectedLayoutSegment();

  return segment ? `${appPrefix}/${segment}` : appPrefix;
}
