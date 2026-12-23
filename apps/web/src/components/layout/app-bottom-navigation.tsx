'use client';

import { useTranslations } from 'next-intl';
import type { PropsWithChildren } from 'react';

import {
  BottomNavigation,
  BottomNavigationContent,
  BottomNavigationItem,
  BottomNavigationItemIcon,
  BottomNavigationItemLabel,
  BottomNavigationList,
} from '@/components/ui/bottom-navigation';
import { appNavigation } from '@/config/navigation';
import { useActiveRoute } from '@/hooks/use-active-route';
import { Link } from '@/i18n/navigation';

export function AppBottomNavigation({ children }: PropsWithChildren) {
  const t = useTranslations('Navigation');
  const activeHref = useActiveRoute();

  return (
    // uses manual activation to prevent route changes when navigating with arrow keys
    // https://ui-sdk.dev/docs/react/components/tabs#manual-activation
    <BottomNavigation value={activeHref} activation="manual">
      <BottomNavigationContent value={activeHref}>
        {children}
      </BottomNavigationContent>

      <BottomNavigationList className="md:hidden">
        {appNavigation.map(({ title, href, icon: Icon }) => (
          <BottomNavigationItem
            key={href}
            value={href}
            render={<Link href={href} />}
          >
            <BottomNavigationItemIcon>
              <Icon />
            </BottomNavigationItemIcon>

            <BottomNavigationItemLabel>{t(title)}</BottomNavigationItemLabel>
          </BottomNavigationItem>
        ))}
      </BottomNavigationList>
    </BottomNavigation>
  );
}
