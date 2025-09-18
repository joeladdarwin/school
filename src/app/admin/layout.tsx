
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { AdminHeader } from '@/components/admin/admin-header';
import { AdminNav } from '@/components/admin/admin-nav';
import { ThemeProvider } from '@/components/theme-provider';
import { DashboardFooter } from '@/components/dashboard-footer';
import { useEffect, useState } from 'react';
import { getSchoolName, getLogoUrl } from '@/lib/actions';

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [schoolName, setSchoolName] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      async function fetchData() {
          const [name, url] = await Promise.all([getSchoolName(), getLogoUrl()]);
          setSchoolName(name);
          setLogoUrl(url);
          setLoading(false);
      }
      fetchData();
  }, []);

  const isLoginPage = pathname === '/admin';

  if (isLoginPage) {
    return (
        <div className="bg-muted/40 flex flex-col min-h-screen justify-center">
            {children}
            <Toaster />
        </div>
    );
  }
  
  if (loading) {
      return <div>Loading...</div>; // Or a proper skeleton loader
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="bg-background text-foreground flex min-h-screen">
          <aside className="hidden md:block h-full fixed w-[220px] bg-background border-r">
              <AdminNav schoolName={schoolName} logoUrl={logoUrl} />
          </aside>
          <div className="md:pl-[220px] flex flex-col flex-1">
              <AdminHeader schoolName={schoolName} logoUrl={logoUrl} />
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
