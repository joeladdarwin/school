
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { StudentHeader } from '@/components/student/student-header';
import { StudentNav } from '@/components/student/student-nav';
import { ThemeProvider } from '@/components/theme-provider';

export default function StudentLayout({
  children,
  schoolName,
  logoUrl,
}: {
  children: React.ReactNode;
  schoolName: string;
  logoUrl: string | null;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/student/login';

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
                <StudentNav schoolName={schoolName} logoUrl={logoUrl} />
            </aside>
            <div className="md:pl-[220px] flex flex-col flex-1">
                <StudentHeader schoolName={schoolName} logoUrl={logoUrl} />
                <main className="flex-grow p-4 md:p-8 bg-muted/50">
                {children}
                </main>
            </div>
            <Toaster />
        </div>
    </ThemeProvider>
  );
}
