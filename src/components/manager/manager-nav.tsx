
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Users, UserPlus, Library, CalendarDays, Settings} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';

const managerNavLinks = [
  {href: '/manager/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true},
  {href: '/manager/dashboard/manage-teachers', label: 'Manage Teachers', icon: Users},
  {href: '/manager/dashboard/manage-class', label: 'Manage Class', icon: Library},
  {href: '/manager/dashboard/manage-students', label: 'Manage Students', icon: UserPlus},
  {href: '/manager/dashboard/manage-timetable', label: 'Manage Timetable', icon: CalendarDays},
  {href: '/manager/dashboard/configure-timetable', label: 'Configure Timetable', icon: Settings},
];

export function ManagerNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {managerNavLinks.map(link => {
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
