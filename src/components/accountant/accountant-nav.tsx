
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, Wallet, Receipt, ShoppingCart, BookText, UserX} from 'lucide-react';
import {cn} from '@/lib/utils';
import { Logo } from '@/components/logo';

const accountantNavLinks = [
  {href: '/accountant/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true},
  {href: '/accountant/dashboard/collect-fees', label: 'Collect Fees', icon: Wallet},
  {href: '/accountant/dashboard/teacher-salaries', label: 'Teacher Salaries', icon: Receipt},
  {href: '/accountant/dashboard/school-expenses', label: 'School Expenses', icon: ShoppingCart},
  {href: '/accountant/dashboard/financial-reports', label: 'Financial Reports', icon: BookText},
  {href: '/accountant/dashboard/fee-defaulters', label: 'Fee Defaulters', icon: UserX},
];

export function AccountantNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {accountantNavLinks.map(link => {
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
