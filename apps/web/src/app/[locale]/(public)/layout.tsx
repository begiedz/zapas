import type { PropsWithChildren } from 'react';
import { Footer } from '@/components/layout/public/footer';
import { Header } from '@/components/layout/public/header';

export default function PublicLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex flex-col flex-1">{children}</main>
      <Footer />
    </div>
  );
}
