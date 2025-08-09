
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

import { cn } from '@/lib/utils';
import { PageTransitionWrapper } from '@/components/page-transition-wrapper';
import { getThemeConfig, getSchoolName } from '@/lib/actions';

export async function generateMetadata(): Promise<Metadata> {
  const schoolName = await getSchoolName();
  return {
    title: schoolName,
    description: `A modern school website for ${schoolName}, powered by Next.js and AI.`,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { colorTheme, backgroundTheme } = await getThemeConfig();

  return (
    <html lang="en" suppressHydrationWarning className={cn(colorTheme, backgroundTheme)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Montserrat:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased flex flex-col min-h-screen")}>
          <PageTransitionWrapper>
            {children}
          </PageTransitionWrapper>
          <Toaster />
      </body>
    </html>
  );
}
