
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, ClipboardCheck, Users, Megaphone, CalendarDays, BarChart, UserCheck, DollarSign, Calendar, Library, ShoppingBag, UserPlus, Coins, FileCheck, Package} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { PrincipalConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getPrincipalConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';


const allPrincipalNavLinks = [
  {href: '/principal/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard'},
  {href: '/principal/dashboard/announcements', label: 'Announcements', icon: Megaphone, featureKey: 'announcements'},
  {href: '/principal/dashboard/manage-applicants', label: 'Manage Applicants', icon: FileCheck, featureKey: 'manageApplicants'},
  {href: '/principal/dashboard/leaves', label: 'Leave Approvals', icon: ClipboardCheck, featureKey: 'leaveApprovals'},
  {href: '/principal/dashboard/on-duty-approvals', label: 'On-Duty Approvals', icon: UserPlus, featureKey: 'onDutyApprovals'},
  {href: '/principal/dashboard/staff', label: 'Staff Directory', icon: Users, featureKey: 'staffDirectory'},
  {href: '/principal/dashboard/student-attendance', label: 'Student Attendance', icon: UserCheck, featureKey: 'studentAttendance'},
  {href: '/principal/dashboard/teachers-attendance', label: 'Teachers Attendance', icon: UserCheck, featureKey: 'teacherAttendance'},
  {href: '/principal/dashboard/performance', label: 'Performance', icon: BarChart, featureKey: 'performance'},
  {href: '/principal/dashboard/timetable', label: 'Master Timetable', icon: CalendarDays, featureKey: 'masterTimetable'},
  {href: '/principal/dashboard/events-calendar', label: 'Events Calendar', icon: Calendar, featureKey: 'eventsCalendar'},
  {href: '/principal/dashboard/finance', label: 'Financials', icon: DollarSign, featureKey: 'financials'},
  {href: '/principal/dashboard/budget-approvals', label: 'Budget Approvals', icon: ShoppingBag, featureKey: 'budgetApprovals'},
  {href: '/principal/dashboard/salary-approvals', label: 'Salary Approvals', icon: Coins, featureKey: 'salaryApprovals'},
  {href: '/principal/dashboard/resources', label: 'Resources', icon: Library, featureKey: 'resources'},
  {href: '/principal/dashboard/inventory', label: 'Inventory', icon: Package, featureKey: 'inventory'},
];

function NavSkeleton() {
    return (
        <div className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
                {Array.from({ length: allPrincipalNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function PrincipalNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<PrincipalConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPrincipalConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Principal role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allPrincipalNavLinks.filter(link => {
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
