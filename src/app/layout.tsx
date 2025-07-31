
"use client";

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './globals.css';

import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import { getActiveTheme } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');
  const [theme, setTheme] = useState('theme-default');

  useEffect(() => {
    const fetchTheme = async () => {
      if (!isAdminPage) {
        const activeTheme = await getActiveTheme();
        setTheme(`theme-${activeTheme}`);
      }
    };
    fetchTheme();
  }, [pathname, isAdminPage]);


  return (
    <I18nextProvider i18n={i18n}>
      <html lang={i18n.language} suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
        </head>
        <body className={cn("font-body antialiased flex flex-col min-h-screen", isAdminPage ? '' : theme)}>
          {!isAdminPage && <Header />}
          <main className="flex-grow">{children}</main>
          {!isAdminPage && <Footer />}
          <Toaster />
        </body>
      </html>
    </I18nextProvider>
  );
}
