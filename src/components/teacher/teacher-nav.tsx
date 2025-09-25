

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Users, ClipboardCheck, Award, Megaphone, BarChart, ShoppingBag, ClipboardList, FileText, Library, UserPlus, User} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { TeacherConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getTeacherConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allTeacherNavLinks = [
  {href: '/teachers/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  {href: '/teachers/dashboard/my-classes', label: 'My Classes', icon: Users, featureKey: 'myClasses' },
  {href: '/teachers/dashboard/my-classroom', label: 'Progress Reports', icon: FileText, featureKey: 'progressReports' },
  {href: '/teachers/dashboard/attendance', label: 'Attendance', icon: ClipboardCheck, featureKey: 'attendance' },
  {href: '/teachers/dashboard/gradebook', label: 'Gradebook', icon: Award, featureKey: 'gradebook' },
  {href: '/teachers/dashboard/performance', label: 'Performance', icon: BarChart, featureKey: 'performance' },
  {href: '/teachers/dashboard/announcements', label: 'Announcements', icon: Megaphone, featureKey: 'announcements' },
  {href: '/teachers/dashboard/budget', label: 'Budget Request', icon: ShoppingBag, featureKey: 'budgetRequest' },
  {href: '/teachers/dashboard/resources', label: 'Resources', icon: Library, featureKey: 'resources' },
  {href: '/teachers/dashboard/on-duty-request', label: 'On-Duty Request', icon: UserPlus, featureKey: 'onDutyRequest' },
  {href: '/teachers/dashboard/personal', label: 'Personal', icon: User, featureKey: 'personal'},
];

function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allTeacherNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function TeacherNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<TeacherConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTeacherConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Teacher role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allTeacherNavLinks.filter(link => {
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
