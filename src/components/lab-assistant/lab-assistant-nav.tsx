

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, FlaskConical, CalendarClock, ShieldCheck, Microscope, Wrench, FileText} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { LabAssistantConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getLabAssistantConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allLabAssistantNavLinks = [
  {href: '/lab-assistant/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  {href: '/lab-assistant/dashboard/inventory', label: 'Inventory', icon: FlaskConical, featureKey: 'inventory'},
  {href: '/lab-assistant/dashboard/booking', label: 'Booking', icon: CalendarClock, featureKey: 'booking'},
  {href: '/lab-assistant/dashboard/safety', label: 'Safety', icon: ShieldCheck, featureKey: 'safety'},
  {href: '/lab-assistant/dashboard/student-activity', label: 'Student Activity', icon: Microscope, featureKey: 'studentActivity'},
  {href: '/lab-assistant/dashboard/maintenance', label: 'Maintenance', icon: Wrench, featureKey: 'maintenance'},
  {href: '/lab-assistant/dashboard/documentation', label: 'Documentation', icon: FileText, featureKey: 'documentation'},
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allLabAssistantNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function LabAssistantNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<LabAssistantConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLabAssistantConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Lab Assistant role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allLabAssistantNavLinks.filter(link => {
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
