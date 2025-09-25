

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Book, Users, BarChart} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { LibrarianConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getLibrarianConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allLibrarianNavLinks = [
  {href: '/librarian/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  {href: '/librarian/dashboard/manage-books', label: 'Manage Books', icon: Book, featureKey: 'manageBooks'},
  {href: '/librarian/dashboard/manage-members', label: 'Manage Members', icon: Users, featureKey: 'manageMembers'},
  {href: '/librarian/dashboard/track-members', label: 'Track Members', icon: BarChart, featureKey: 'trackMembers'},
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allLibrarianNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function LibrarianNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<LibrarianConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLibrarianConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Librarian role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allLibrarianNavLinks.filter(link => {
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
