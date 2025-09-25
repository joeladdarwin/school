

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, ClipboardPenLine, BookCheck, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { StudentConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getStudentConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';


const allStudentNavLinks = [
  { href: '/student/dashboard/personal', label: 'Personal', icon: User, featureKey: 'personal' },
  { href: '/student/dashboard/todays-homework', label: 'Today\'s Homework', icon: Clock, featureKey: 'todaysHomework' },
  { href: '/student/dashboard/apply-leave', label: 'Apply Leave', icon: ClipboardPenLine, featureKey: 'applyLeave' },
];

function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allStudentNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function StudentNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<StudentConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Student role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allStudentNavLinks.filter(link => {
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
