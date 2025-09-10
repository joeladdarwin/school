
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { OfficeStaffHeader } from '@/components/office-staff/office-staff-header';
import { OfficeStaffNav } from '@/components/office-staff/office-staff-nav';
import { ThemeProvider } from '@/components/theme-provider';
import { DashboardFooter } from '@/components/dashboard-footer';

export default function OfficeStaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/teachers/login'; // Office Staff uses the same login page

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
                <OfficeStaffNav />
            </aside>
            <div className="md:pl-[220px] flex flex-col flex-1">
                <OfficeStaffHeader />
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
