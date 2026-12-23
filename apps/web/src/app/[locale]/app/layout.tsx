import type { PropsWithChildren } from 'react';
import { AppShell } from './_shell/app-shell';

export default function AppLayout({ children }: PropsWithChildren) {
  return <AppShell>{children}</AppShell>;
}
