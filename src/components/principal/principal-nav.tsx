
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, ClipboardCheck, Users, Megaphone, CalendarDays, BarChart, UserCheck, DollarSign, Calendar, Library, ShoppingBag, UserPlus, Coins} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';

const principalNavLinks = [
  {href: '/principal/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true},
  {href: '/principal/dashboard/announcements', label: 'Announcements', icon: Megaphone},
  {href: '/principal/dashboard/leaves', label: 'Leave Approvals', icon: ClipboardCheck},
  {href: '/principal/dashboard/on-duty-approvals', label: 'On-Duty Approvals', icon: UserPlus},
  {href: '/principal/dashboard/staff', label: 'Staff Directory', icon: Users},
  {href: '/principal/dashboard/student-attendance', label: 'Student Attendance', icon: UserCheck},
  {href: '/principal/dashboard/teachers-attendance', label: 'Teachers Attendance', icon: UserCheck},
  {href: '/principal/dashboard/performance', label: 'Performance', icon: BarChart},
  {href: '/principal/dashboard/timetable', label: 'Master Timetable', icon: CalendarDays},
  {href: '/principal/dashboard/events-calendar', label: 'Events Calendar', icon: Calendar},
  {href: '/principal/dashboard/finance', label: 'Financials', icon: DollarSign},
  {href: '/principal/dashboard/budget-approvals', label: 'Budget Approvals', icon: ShoppingBag},
  {href: '/principal/dashboard/salary-approvals', label: 'Salary Approvals', icon: Coins},
  {href: '/principal/dashboard/resources', label: 'Resources', icon: Library},
];

export function PrincipalNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow overflow-y-auto">
            <ul className="space-y-1">
            {principalNavLinks.map(link => {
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
