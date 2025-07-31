
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './globals.css';

import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import { getActiveTheme } from '@/lib/actions';
import { cn } from '@/lib/utils';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This is a simplified check. We assume if it's not an admin page, it's a public page.
  // A more robust solution might involve route groups, but this works for the current structure.
  // We'll handle the admin-specific layout in src/app/admin/layout.tsx
  const themeName = await getActiveTheme();
  const themeClass = `theme-${themeName}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased flex flex-col min-h-screen", themeClass)}>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <Toaster />
      </body>
    </html>
  );
}
