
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

  if (isLoginPage) {
    return <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen justify-center">{children}</div>;
  }

  return (
    <div className="admin-theme">
        <div className="bg-background text-foreground flex min-h-screen">
            <aside className="hidden md:block h-full fixed w-[220px] bg-[hsl(var(--wp-admin-sidebar-bg))]">
                <AdminNav />
            </aside>
            <div className="md:pl-[220px] flex flex-col flex-1">
                <AdminHeader />
                <main className="flex-grow p-4 md:p-8 bg-muted/50">
                {children}
                </main>
            </div>
            <Toaster />
        </div>
    </div>
  );
}
