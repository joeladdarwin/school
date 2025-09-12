
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

import { cn } from '@/lib/utils';
import { getThemeConfig, getSchoolName, getLogoUrl } from '@/lib/actions';
import { LayoutProvider } from '@/components/layout-provider';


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
  const schoolName = await getSchoolName();
  const logoUrl = await getLogoUrl();
  
  return (
    <html lang="en" suppressHydrationWarning className={cn(colorTheme, backgroundTheme)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Lora:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased flex flex-col min-h-screen")}>
          <LayoutProvider schoolName={schoolName} logoUrl={logoUrl}>
            {children}
          </LayoutProvider>
      </body>
    </html>
  );
}
