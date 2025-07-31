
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
        <div className="grid md:grid-cols-[220px_1fr] min-h-screen">
            <aside className="hidden md:block h-full fixed w-[220px] bg-[hsl(var(--wp-admin-sidebar-bg))]">
                <AdminNav />
            </aside>
            <div className="md:pl-[220px] flex flex-col">
                <AdminHeader />
                <main className='flex-grow p-4 md:p-8 bg-muted/50'>
                {children}
                </main>
            </div>
        </div>
      )}
      <Toaster />
    </div>
  );
}
