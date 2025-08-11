
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, ClipboardPenLine, BookCheck, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';

const navLinks = [
  { href: '/student/dashboard/personal', label: 'Personal', icon: User },
  { href: '/student/dashboard/todays-homework', label: 'Today\'s Homework', icon: Clock },
  { href: '/student/dashboard/apply-leave', label: 'Apply Leave', icon: ClipboardPenLine },
];

export function StudentNav() {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b">
            <Logo />
        </div>
        <nav className="p-4 flex-grow">
            <ul className="space-y-1">
            {navLinks.map(link => {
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
