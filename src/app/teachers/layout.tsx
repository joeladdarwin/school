
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { Logo } from '@/components/logo';

function TeacherHeader() {
  const handleLogout = () => {
    // In a real app, you would invalidate the session here.
    window.location.href = '/';
  };

  return (
     <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
            <Logo />
            <div className="hidden md:block text-lg font-semibold">
              Teacher Dashboard
            </div>
        </div>
        <div className="flex-1 md:flex-none flex justify-end items-center gap-2">
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
        </div>
      </div>
    </header>
  );
}


export default function TeachersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/teachers/login';

  if (isLoginPage) {
    return (
        <div className="flex flex-col min-h-screen justify-center bg-muted/40">
            {children}
            <Toaster />
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
        <TeacherHeader />
        <main className="flex-grow bg-background">
          {children}
        </main>
        <Toaster />
    </div>
  );
}
