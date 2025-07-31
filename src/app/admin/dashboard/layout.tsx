
'use client';

import { AdminHeader } from "@/components/admin/admin-header";
import { AdminNav } from "@/components/admin/admin-nav";
import { usePathname } from 'next/navigation';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin';

  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div className="grid md:grid-cols-[220px_1fr] h-full">
      <aside className="hidden md:block h-full w-[220px] fixed top-16 left-0">
        <AdminNav />
      </aside>
      <div className="md:pl-[220px]">
        <AdminHeader />
        <main className='p-4 md:p-8 bg-[hsl(var(--background))]'>
          {children}
        </main>
      </div>
    </div>
  );
}
