import { type LucideIcon, Package, Plus, Settings } from 'lucide-react';
import { useSelectedLayoutSegment } from 'next/navigation';

import { type AppRoute, appPrefix, appRoutes } from './routes';

type NavigationItem = {
  title: string;
  href: AppRoute;
  icon: LucideIcon;
};

export const appNavigation: NavigationItem[] = [
  { title: 'inventory', href: appRoutes.inventory, icon: Package },
  { title: 'add', href: appRoutes.add, icon: Plus },
  { title: 'settings', href: appRoutes.settings, icon: Settings },
];
