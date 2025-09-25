

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, UserPlus, Library, CalendarDays, Settings, FileCheck, BookCopy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { ManagerConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getManagerConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allManagerNavLinks = [
  { href: '/manager/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  { href: '/manager/dashboard/manage-staff', label: 'Manage Staff', icon: Users, featureKey: 'manageStaff' },
  { href: '/manager/dashboard/manage-department', label: 'Manage Department', icon: BookCopy, featureKey: 'manageDepartment' },
  { href: '/manager/dashboard/manage-class', label: 'Manage Class', icon: Library, featureKey: 'manageClass' },
  { href: '/manager/dashboard/manage-students', label: 'Manage Students', icon: UserPlus, featureKey: 'manageStudents' },
  { href: '/manager/dashboard/manage-applicants', label: 'Manage Applicants', icon: FileCheck, featureKey: 'manageApplicants' },
  { href: '/manager/dashboard/manage-timetable', label: 'Manage Timetable', icon: CalendarDays, featureKey: 'manageTimetable' },
  { href: '/manager/dashboard/configure-timetable', label: 'Configure Timetable', icon: Settings, featureKey: 'configureTimetable' },
];

function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allManagerNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function ManagerNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<ManagerConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getManagerConfig().then(data => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b"><Logo schoolName={schoolName} logoUrl={logoUrl} /></div>
            <NavSkeleton />
        </div>
    );
  }
  
  if (!config || !config.enabled) {
      return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b"><Logo schoolName={schoolName} logoUrl={logoUrl} /></div>
            <div className="p-4 text-sm text-muted-foreground">Manager role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allManagerNavLinks.filter(link => {
      if (link.featureKey === 'dashboard') return true;
      return config.features[link.featureKey as keyof typeof config.features]?.enabled;
  });

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        <nav className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
            {enabledLinks.map(link => {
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
