

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, HardDrive, Network, Users, Ticket, ListCollapse, Shield} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Skeleton } from '@/components/ui/skeleton';

const allItAdminNavLinks = [
  {href: '/it-admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  {href: '/it-admin/dashboard/device-inventory', label: 'Device Inventory', icon: HardDrive },
  {href: '/it-admin/dashboard/network-status', label: 'Network Status', icon: Network },
  {href: '/it-admin/dashboard/user-management', label: 'User Management', icon: Users },
  {href: '/it-admin/dashboard/ticketing-system', label: 'Ticketing System', icon: Ticket },
  {href: '/it-admin/dashboard/backup-logs', label: 'Backup Logs', icon: ListCollapse },
  {href: '/it-admin/dashboard/security', label: 'Security', icon: Shield },
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allItAdminNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function ItAdminNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        <nav className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
            {allItAdminNavLinks.map(link => {
                const isActive = link.exact
                ? pathname === link.href
                : pathname.startsWith(link.href);

                return (
                <li key={link.href}>
                    <Link 
                        href={link.href}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            isActive 
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted"
                        )}
                    >
                        <link.icon className="h-4 w-4" />
                        {link.label}
                    </Link>
                </li>
                );
            })}
            </ul>
        </nav>
    </div>
  );
}
