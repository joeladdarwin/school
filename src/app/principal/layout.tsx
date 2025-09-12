
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { PrincipalHeader } from '@/components/principal/principal-header';
import { PrincipalNav } from '@/components/principal/principal-nav';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { DashboardFooter } from '@/components/dashboard-footer';
import { useEffect, useState } from 'react';
import { getCmsConfig, getMenuConfig, getSchoolName, getLogoUrl } from '@/lib/actions';
import { notFound, redirect } from 'next/navigation';

export default function PrincipalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [cmsEnabled, setCmsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [schoolName, setSchoolName] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    async function checkConfig() {
      const [cmsConf, menuConf, name, url] = await Promise.all([
        getCmsConfig(),
        getMenuConfig(),
        getSchoolName(),
        getLogoUrl()
      ]);
      
      const allPublicDisabled = Object.values(menuConf).every(item => !item.enabled);
      if (allPublicDisabled) {
        redirect('/under-construction');
        return;
      }
      
      setCmsEnabled(cmsConf.enabled);
      setSchoolName(name);
      setLogoUrl(url);
      setLoading(false);
    }
    checkConfig();
  }, []);

  const isLoginPage = pathname === '/teachers/login';

  if (loading && !isLoginPage) {
    return <div>Loading...</div>; // Or a proper skeleton loader
  }
  
  if (!cmsEnabled && !isLoginPage) {
    notFound();
  }

  if (isLoginPage) {
    return (
        <div className="flex flex-col min-h-screen justify-center bg-muted/40">
            {children}
            <Toaster />
        </div>
    );
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
        <div className="flex min-h-screen">
            <aside className="hidden md:block h-full fixed w-[220px] bg-background border-r">
                <PrincipalNav schoolName={schoolName} logoUrl={logoUrl} />
            </aside>
            <div className="md:pl-[220px] flex flex-col flex-1">
                <PrincipalHeader schoolName={schoolName} logoUrl={logoUrl} />
                <main className="flex-grow p-4 md:p-8 bg-muted/50">
                {children}
                </main>
                <DashboardFooter />
            </div>
            <Toaster />
        </div>
    </ThemeProvider>
  );
}
