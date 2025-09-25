

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, ListChecks, Wrench, Trash2, Bus, GanttChartSquare, ShieldAlert} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Skeleton } from '@/components/ui/skeleton';

const allSupportStaffNavLinks = [
  {href: '/support-staff/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  {href: '/support-staff/dashboard/task-assignments', label: 'Task Assignments', icon: ListChecks },
  {href: '/support-staff/dashboard/maintenance-tracking', label: 'Maintenance Tracking', icon: Wrench },
  {href: '/support-staff/dashboard/cleaning-logs', label: 'Cleaning Logs', icon: Trash2 },
  {href: '/support-staff/dashboard/transport-coordination', label: 'Transport', icon: Bus },
  {href: '/support-staff/dashboard/shift-management', label: 'Shift Management', icon: GanttChartSquare },
  {href: '/support-staff/dashboard/emergency-protocols', label: 'Emergency', icon: ShieldAlert },
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allSupportStaffNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function SupportStaffNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        <nav className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
            {allSupportStaffNavLinks.map(link => {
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
