
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

import { cn } from '@/lib/utils';
import { getActiveTheme } from '@/lib/actions';
import { headers } from 'next/headers';

export const metadata: Metadata = {
  title: 'St Lassalle Thoothukudi',
  description: 'A modern school website powered by Next.js and AI.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const activeTheme = await getActiveTheme();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased flex flex-col min-h-screen", activeTheme)}>
          <main className="flex-grow">{children}</main>
          <Toaster />
      </body>
    </html>
  );
}
