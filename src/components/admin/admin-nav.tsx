
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Home, Info, BookOpen, GraduationCap, Megaphone, Mail, Trophy, Calendar, Library, Settings} from 'lucide-react';
import {cn} from '@/lib/utils';
import {Button} from '@/components/ui/button';
import { Logo } from '../logo';

const adminNavLinks = [
  {href: '/admin/dashboard', label: 'Dashboard', icon: Home, exact: true},
  {href: '/admin/dashboard/home', label: 'Home Page', icon: Home},
  {href: '/admin/dashboard/about', label: 'About Us', icon: Info},
  {href: '/admin/dashboard/academics', label: 'Academics', icon: BookOpen},
  {href: '/admin/dashboard/achievements', label: 'Achievements', icon: Trophy},
  {href: '/admin/dashboard/admissions', label: 'Admissions', icon: GraduationCap},
  {href: '/admin/dashboard/news', label: 'Existing Events', icon: Megaphone},
  {href: '/admin/dashboard/upcoming-events', label: 'Upcoming Events', icon: Calendar},
  {href: '/admin/dashboard/resources', label: 'Resources', icon: Library},
  {href: '/admin/dashboard/contact', label: 'Contact', icon: Mail},
  {href: '/admin/dashboard/configuration', label: 'Configuration', icon: Settings},
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {adminNavLinks.map(link => {
                const isActive = link.exact
                ? pathname === link.href
                : pathname.startsWith(link.href) && !link.exact;
                
                const isDashboard = link.href === '/admin/dashboard';
                const dashboardActive = isDashboard && pathname === '/admin/dashboard';

                const active = dashboardActive || (!isDashboard && isActive);

                return (
                <li key={link.href}>
                    <Link 
                        href={link.href}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            active 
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
