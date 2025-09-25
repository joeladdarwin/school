

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Users, Calendar, Trophy, Activity, ClipboardList, Shield} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { SportsCoachConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getSportsCoachConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allSportsCoachNavLinks = [
  {href: '/sports-coach/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  {href: '/sports-coach/dashboard/team-management', label: 'Team Management', icon: Users, featureKey: 'teamManagement'},
  {href: '/sports-coach/dashboard/practice-schedules', label: 'Schedules', icon: Calendar, featureKey: 'practiceSchedules'},
  {href: '/sports-coach/dashboard/event-planning', label: 'Events', icon: Trophy, featureKey: 'eventPlanning'},
  {href: '/sports-coach/dashboard/fitness-tracking', label: 'Fitness Tracking', icon: Activity, featureKey: 'fitnessTracking'},
  {href: '/sports-coach/dashboard/equipment-inventory', label: 'Inventory', icon: ClipboardList, featureKey: 'equipmentInventory'},
  {href: '/sports-coach/dashboard/injury-reports', label: 'Injury Reports', icon: Shield, featureKey: 'injuryReports'},
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allSportsCoachNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function SportsCoachNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<SportsCoachConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSportsCoachConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Sports Coach role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allSportsCoachNavLinks.filter(link => {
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
