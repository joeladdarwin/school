
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Users, ClipboardCheck, Award, Megaphone, BarChart, ShoppingBag, ClipboardList, FileText, Library, UserPlus} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';

const teacherNavLinks = [
  {href: '/teachers/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true},
  {href: '/teachers/dashboard/my-classes', label: 'My Classes', icon: Users},
  {href: '/teachers/dashboard/my-classroom', label: 'Progress Reports', icon: FileText},
  {href: '/teachers/dashboard/attendance', label: 'Attendance', icon: ClipboardCheck},
  {href: '/teachers/dashboard/gradebook', label: 'Gradebook', icon: Award},
  {href: '/teachers/dashboard/performance', label: 'Performance', icon: BarChart},
  {href: '/teachers/dashboard/announcements', label: 'Announcements', icon: Megaphone},
  {href: '/teachers/dashboard/budget', label: 'Budget Request', icon: ShoppingBag},
  {href: '/teachers/dashboard/resources', label: 'Resources', icon: Library},
  {href: '/teachers/dashboard/on-duty-request', label: 'On-Duty Request', icon: UserPlus},
];

export function TeacherNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {teacherNavLinks.map(link => {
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
