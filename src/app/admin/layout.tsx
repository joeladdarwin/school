
'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminNav } from "@/components/admin/admin-nav";
import { cn } from '@/lib/utils';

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
        <div className={cn(!isLoginPage && "grid md:grid-cols-[220px_1fr] flex-1")}>
            {!isLoginPage && (
              <aside className="hidden md:block h-full">
                  <AdminNav />
              </aside>
            )}
            <main className={cn(
              "flex-grow",
              !isLoginPage && "p-4 md:p-8 bg-[hsl(var(--background))]"
            )}>{children}</main>
        </div>
        <Toaster />
    </div>
  );
}
