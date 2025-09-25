

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, CircleUser, Wallet, FileText, UserCheck, Phone, Calendar} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import { Skeleton } from '@/components/ui/skeleton';

const allOfficeStaffNavLinks = [
  {href: '/office-staff/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  {href: '/office-staff/dashboard/student-records', label: 'Student Records', icon: CircleUser },
  {href: '/office-staff/dashboard/fee-collection', label: 'Fee Collection', icon: Wallet },
  {href: '/office-staff/dashboard/document-generation', label: 'Document Generation', icon: FileText },
  {href: '/office-staff/dashboard/staff-attendance', label: 'Staff Attendance', icon: UserCheck },
  {href: '/office-staff/dashboard/communication', label: 'Communication', icon: Phone },
  {href: '/office-staff/dashboard/event-scheduling', label: 'Event Scheduling', icon: Calendar },
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allOfficeStaffNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function OfficeStaffNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        <nav className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
            {allOfficeStaffNavLinks.map(link => {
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
