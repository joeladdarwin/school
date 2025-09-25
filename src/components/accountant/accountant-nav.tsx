

'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Wallet, Receipt, ShoppingCart, BookText, UserX, FileCheck} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';
import type { AccountantConfig } from '@/lib/types';
import { useEffect, useState } from 'react';
import { getAccountantConfig } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const allAccountantNavLinks = [
  {href: '/accountant/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true, featureKey: 'dashboard' },
  {href: '/accountant/dashboard/collect-fees', label: 'Collect Fees', icon: Wallet, featureKey: 'collectFees'},
  {href: '/accountant/dashboard/manage-applicants', label: 'Manage Applicants', icon: FileCheck, featureKey: 'manageApplicants'},
  {href: '/accountant/dashboard/teacher-salaries', label: 'Teacher Salaries', icon: Receipt, featureKey: 'teacherSalaries'},
  {href: '/accountant/dashboard/school-expenses', label: 'School Expenses', icon: ShoppingCart, featureKey: 'schoolExpenses'},
  {href: '/accountant/dashboard/financial-reports', label: 'Financial Reports', icon: BookText, featureKey: 'financialReports'},
  {href: '/accountant/dashboard/fee-defaulters', label: 'Fee Defaulters', icon: UserX, featureKey: 'feeDefaulters'},
];


function NavSkeleton() {
    return (
        <div className="p-4 flex-grow">
            <ul className="space-y-1">
                {Array.from({ length: allAccountantNavLinks.length }).map((_, i) => (
                    <li key={i}>
                        <Skeleton className="h-10 w-full" />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function AccountantNav({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const pathname = usePathname();
  const [config, setConfig] = useState<AccountantConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAccountantConfig().then(data => {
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
            <div className="p-4 text-sm text-muted-foreground">Accountant role is disabled.</div>
        </div>
      );
  }

  const enabledLinks = allAccountantNavLinks.filter(link => {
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
