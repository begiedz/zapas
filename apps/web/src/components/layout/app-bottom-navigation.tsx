'use client';

import { Package, Plus, Settings } from 'lucide-react';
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
import { Link, usePathname } from '@/i18n/navigation';

const navigation = [
  { title: 'inventory', href: '/', icon: Package },
  { title: 'add', href: '/add', icon: Plus },
  { title: 'settings', href: '/settings', icon: Settings },
] as const;

export function AppBottomNavigation({ children }: PropsWithChildren) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();

  return (
    /**
     * Uses manual activation to prevent route changes when navigating with arrow keys.
     *
     * @see https://ui-sdk.dev/docs/react/components/tabs#manual-activation
     */
    <BottomNavigation value={pathname} activation="manual">
      <BottomNavigationContent value={pathname}>
        {children}
      </BottomNavigationContent>

      <BottomNavigationList className="md:hidden">
        {navigation.map(({ title, href, icon: Icon }) => (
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
