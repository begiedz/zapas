import type { Metadata, Viewport } from 'next';
import { Inter, Josefin_Sans } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { AppShell } from '@/components/layout/app-shell';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { Providers } from '../providers';

import '../globals.css';

export const viewport: Viewport = {
  viewportFit: 'cover',
};

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const josefin = Josefin_Sans({
  subsets: ['latin'],
  variable: '--font-josefin',
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');

  return { title: 'zapas', description: t('description') };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
}: LayoutProps<'/[locale]'>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        'h-full',
        'antialiased',
        'font-sans',
        inter.variable,
        josefin.variable,
      )}
    >
      <body className="min-h-full">
        <NextIntlClientProvider>
          <Providers>
            <AppShell>{children}</AppShell>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
