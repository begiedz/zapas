import type { PropsWithChildren } from 'react';
import { AppShell } from '@/components/layout/app/app-shell';

export default function AppLayout({ children }: PropsWithChildren) {
  return <AppShell>{children}</AppShell>;
}
