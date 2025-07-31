import { AdminHeader } from "@/components/admin/admin-header";
import { AdminNav } from "@/components/admin/admin-nav";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <AdminHeader />
      <div className="grid md:grid-cols-[256px_1fr] flex-1">
        <aside className="hidden md:block border-r">
          <AdminNav />
        </aside>
        <main className="flex-grow p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}