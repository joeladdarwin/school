
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminNav } from "@/components/admin/admin-nav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin';

  return (
    <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen">
      {!isLoginPage && <AdminHeader />}
      <div className="flex-1 grid md:grid-cols-[auto_1fr]">
        {!isLoginPage && (
          <aside className="hidden md:block h-full w-[220px]">
            <AdminNav />
          </aside>
        )}
        <main className={isLoginPage ? 'flex-grow' : 'p-4 md:p-8 bg-[hsl(var(--background))]'}>
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
