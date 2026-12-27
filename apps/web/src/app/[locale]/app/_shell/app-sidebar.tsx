'use client';

import { APP_NAME } from '@zapas/shared';
import { UserRound } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { appRoutes } from '@/config/routes';
import { Link, usePathname } from '@/i18n/navigation';
import { appNavigation } from './navigation';
import { useActiveRoute } from './use-active-route';

export function AppSidebar(props: ComponentProps<typeof Sidebar>) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const activeHref = useActiveRoute();
  const { isMobile } = useSidebar();

  if (isMobile) return null;

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href={appRoutes.inventory} />}
              tooltip={APP_NAME}
              aria-label={APP_NAME}
            >
              <Image
                src="/icon.svg"
                alt={APP_NAME}
                width={32}
                height={32}
                className="size-8 shrink-0"
              />

              <span className="font-brand font-bold text-2xl italic">
                {APP_NAME.toLocaleLowerCase()}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('label')}</SidebarGroupLabel>

          <nav aria-label={t('label')}>
            <SidebarMenu>
              {appNavigation.map(({ title, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    render={<Link href={href} />}
                    tooltip={t(title)}
                    isActive={activeHref === href}
                    aria-current={pathname === href ? 'page' : undefined}
                  >
                    <Icon />
                    <span>{t(title)}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex group-data-[collapsible=icon]:justify-center items-center gap-2 p-2 group-data-[collapsible=icon]:p-0">
          <Avatar className="size-8 shrink-0">
            <AvatarFallback>
              <UserRound className="size-4" />
            </AvatarFallback>
          </Avatar>

          <span className="group-data-[collapsible=icon]:hidden text-sm">
            {t('account')}
          </span>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
