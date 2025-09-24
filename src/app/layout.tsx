

import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { Inter, Lora } from 'next/font/google';

import { cn } from '@/lib/utils';
import { getThemeConfig, getGtmConfig } from '@/lib/actions';
import { GoogleTagManager } from '@/components/google-tag-manager';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const { getSchoolName } = await import('@/lib/actions');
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
  const gtmConfig = await getGtmConfig();
  
  return (
    <html lang="en" suppressHydrationWarning className={cn(colorTheme, backgroundTheme)}>
      <head>
        <GoogleTagManager gtmConfig={gtmConfig} part="head" />
      </head>
      <body className={cn("font-body antialiased flex flex-col min-h-screen", inter.variable, lora.variable)}>
          <GoogleTagManager gtmConfig={gtmConfig} part="body" />
          {children}
          <Toaster />
      </body>
    </html>
  );
}
