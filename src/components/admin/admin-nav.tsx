
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Home, Info, BookOpen, GraduationCap, Megaphone, Mail, Trophy, Calendar, Library, Settings} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '../logo';
import { getMenuConfig } from '@/lib/actions';
import { useEffect, useState } from 'react';
import type { MenuConfig } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const allAdminNavLinks = [
  {href: '/admin/dashboard', label: 'Dashboard', icon: Home, exact: true, menuKey: 'home'},
  {href: '/admin/dashboard/home', label: 'Home Page', icon: Home, menuKey: 'home'},
  {href: '/admin/dashboard/about', label: 'About Us', icon: Info, menuKey: 'aboutUs'},
  {href: '/admin/dashboard/academics', label: 'Academics', icon: BookOpen, menuKey: 'academics'},
  {href: '/admin/dashboard/achievements', label: 'Achievements', icon: Trophy, menuKey: 'achievements'},
  {href: '/admin/dashboard/admissions', label: 'Admissions', icon: GraduationCap, menuKey: 'admissions'},
  {href: '/admin/dashboard/news', label: 'Existing Events', icon: Megaphone, menuKey: 'newsAndEvents'},
  {href: '/admin/dashboard/upcoming-events', label: 'Upcoming Events', icon: Calendar, menuKey: 'newsAndEvents'},
  {href: '/admin/dashboard/resources', label: 'Resources', icon: Library, menuKey: 'resources'},
  {href: '/admin/dashboard/contact', label: 'Contact', icon: Mail, menuKey: 'contact'},
  {href: '/admin/dashboard/configuration', label: 'Configuration', icon: Settings, menuKey: 'configuration'},
  {href: '/admin/dashboard/settings', label: 'Site Settings', icon: Settings, menuKey: 'settings'},
];

function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allAdminNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function AdminNav() {
  const pathname = usePathname();
  const [menuConfig, setMenuConfig] = useState<MenuConfig | null>(null);

  useEffect(() => {
    getMenuConfig().then(setMenuConfig);
  }, []);

  if (!menuConfig) {
      return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b"><Logo /></div>
            <NavSkeleton />
        </div>
      );
  }
  
  const enabledLinks = allAdminNavLinks.filter(link => {
      // Always show dashboard, configuration, and settings
      if (['Dashboard', 'Configuration', 'Site Settings'].includes(link.label)) return true;
      const key = link.menuKey as keyof MenuConfig;
      return menuConfig[key]?.enabled;
  });

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {enabledLinks.map(link => {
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
