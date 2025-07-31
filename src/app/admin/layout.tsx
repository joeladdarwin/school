
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { AdminHeader } from '@/components/admin/admin-header';
import { AdminNav } from '@/components/admin/admin-nav';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin';

  return (
    <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen">
      {isLoginPage ? (
        <main className="flex-grow">{children}</main>
      ) : (
        <div className="grid md:grid-cols-[220px_1fr] h-full">
            <aside className="hidden md:block h-full w-[220px] fixed top-0 left-0 pt-16">
                <AdminNav />
            </aside>
            <div className="md:pl-[220px]">
                <AdminHeader />
                <main className='p-4 md:p-8 bg-[hsl(var(--background))]'>
                {children}
                </main>
            </div>
        </div>
      )}
      <Toaster />
    </div>
  );
}
