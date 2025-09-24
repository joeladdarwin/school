

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Home, Info, BookOpen, GraduationCap, Megaphone, Mail, Trophy, Calendar, Library, Settings, Users, FileCog, MessageSquare, LineChart} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '../logo';
import { getMenuConfig, getCmsConfig } from '@/lib/actions';
import { useEffect, useState } from 'react';
import type { MenuConfig, CmsConfig } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const allAdminNavLinks = [
  {href: '/admin/dashboard/settings', label: 'Site Settings', icon: Settings, menuKey: 'settings'},
  {href: '/admin/dashboard/home', label: 'Home Page', icon: Home, menuKey: 'home'},
  {href: '/admin/dashboard/about', label: 'About Us', icon: Info, menuKey: 'aboutUs'},
  {href: '/admin/dashboard/academics', label: 'Academics', icon: BookOpen, menuKey: 'academics'},
  {href: '/admin/dashboard/achievements', label: 'Achievements', icon: Trophy, menuKey: 'achievements'},
  {href: '/admin/dashboard/admissions', label: 'Admissions', icon: GraduationCap, menuKey: 'admissions'},
  {href: '/admin/dashboard/news', label: 'Existing Events', icon: Megaphone, menuKey: 'newsAndEvents'},
  {href: '/admin/dashboard/upcoming-events', label: 'Upcoming Events', icon: Calendar, menuKey: 'newsAndEvents'},
  {href: '/admin/dashboard/contact', label: 'Contact', icon: Mail, menuKey: 'contact'},
  {href: '/admin/dashboard/faq', label: 'FAQ', icon: MessageSquare, menuKey: 'faq'},
  {href: '/admin/dashboard/manage-manager', label: 'Manage Manager', icon: Users, menuKey: 'manageManager', cmsFeature: true},
  {href: '/admin/dashboard/admin-settings', label: 'Admin Settings', icon: Users, menuKey: 'adminSettings', cmsFeature: true},
  {href: '/admin/dashboard/configuration', label: 'Administration', icon: FileCog, menuKey: 'configuration', cmsFeature: true},
  {href: '/admin/dashboard/seo', label: 'SEO', icon: LineChart, menuKey: 'seo', cmsFeature: true},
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

export function AdminNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [menuConfig, setMenuConfig] = useState<MenuConfig | null>(null);
  const [cmsConfig, setCmsConfig] = useState<CmsConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConfigs = async () => {
        setLoading(true);
        const [menuData, cmsData] = await Promise.all([getMenuConfig(), getCmsConfig()]);
        setMenuConfig(menuData);
        setCmsConfig(cmsData);
        setLoading(false);
    };
    fetchConfigs();
  }, []);

  if (loading) {
      return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b"><Logo schoolName={schoolName} logoUrl={logoUrl} /></div>
            <NavSkeleton />
        </div>
      );
  }
  
  const enabledLinks = allAdminNavLinks.filter(link => {
      // Always show settings, SEO, and CMS configuration.
      if (['settings', 'configuration', 'adminSettings', 'seo'].includes(link.menuKey)) {
        return true;
      }

      // Other CMS features are controlled by cmsConfig
      if (link.cmsFeature && cmsConfig) {
          return cmsConfig.enabled;
      }
      
      // For Home page link, show it if ANY other menu item is enabled.
      if (link.menuKey === 'home') {
          return Object.values(menuConfig || {}).some(item => item.enabled);
      }

      // Other links are controlled by menuConfig
      if (menuConfig) {
        const key = link.menuKey as keyof MenuConfig;
        return menuConfig[key as keyof MenuConfig]?.enabled ?? true;
      }
      
      return true; // Default to showing if configs not loaded yet
  });

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {enabledLinks.map(link => {
                const isActive = pathname.startsWith(link.href);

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
