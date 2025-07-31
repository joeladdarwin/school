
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

  if (isLoginPage) {
    return (
      <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen">
        <main className="flex-grow">{children}</main>
        <Toaster />
      </div>
    );
  }

  return (
    <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen">
      <AdminHeader />
      <div className="grid md:grid-cols-[220px_1fr] flex-1">
        <aside className="hidden md:block h-full">
          <AdminNav />
        </aside>
        <main className="p-4 md:p-8 bg-[hsl(var(--background))]">
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
