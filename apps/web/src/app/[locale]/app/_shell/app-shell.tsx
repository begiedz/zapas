import type { PropsWithChildren } from 'react';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppBottomNavigation } from './app-bottom-navigation';
import { AppSidebar } from './app-sidebar';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar variant="inset" />

        <SidebarInset className="ios-pwa-guard">
          <div className="hidden md:flex p-2">
            <SidebarTrigger />
          </div>

          <AppBottomNavigation>
            <div className="p-4">{children}</div>
          </AppBottomNavigation>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
