
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { AdminHeader } from '@/components/admin/admin-header';
import { AdminNav } from '@/components/admin/admin-nav';
import { ThemeProvider } from '@/components/theme-provider';
import { DashboardFooter } from '@/components/dashboard-footer';

export default function AdminLayout({
  children,
  schoolName,
  logoUrl
}: {
  children: React.ReactNode;
  schoolName: string;
  logoUrl: string | null;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin';

  if (isLoginPage) {
    return <div className="bg-muted/40 flex flex-col min-h-screen justify-center">{children}</div>;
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
