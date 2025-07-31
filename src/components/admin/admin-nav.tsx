
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Home, Info, BookOpen, GraduationCap, Megaphone, Mail, Trophy} from 'lucide-react';
import {cn} from '@/lib/utils';
import {Button} from '@/components/ui/button';

const adminNavLinks = [
  {href: '/admin/dashboard', label: 'Dashboard', icon: Home, exact: true},
  {href: '/admin/dashboard/home', label: 'Home Page', icon: Home},
  {href: '/admin/dashboard/about', label: 'About Us', icon: Info},
  {href: '/admin/dashboard/academics', label: 'Academics', icon: BookOpen},
  {href: '/admin/dashboard/achievements', label: 'Achievements', icon: Trophy},
  {href: '/admin/dashboard/admissions', label: 'Admissions', icon: GraduationCap},
  {href: '/admin/dashboard/news', label: 'News & Events', icon: Megaphone},
  {href: '/admin/dashboard/contact', label: 'Contact', icon: Mail},
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-background">
      <nav className="p-4">
        <ul className="space-y-2">
          {adminNavLinks.map(link => {
            const isActive = link.exact
              ? pathname === link.href
              : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Button
                  asChild
                  variant={isActive ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                >
                  <Link href={link.href}>
                    <link.icon className="mr-2 h-4 w-4" />
                    {link.label}
                  </Link>
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
