
'use client';

import { Toaster } from '@/components/ui/toaster';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-theme bg-background text-foreground flex flex-col min-h-screen">
      <main className="flex-grow">
        {children}
      </main>
      <Toaster />
    </div>
  );
}
