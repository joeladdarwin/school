
"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { navLinks as staticNavLinks } from "@/lib/mock-data";
import { useState, useEffect } from "react";
import { getMenuConfig } from "@/lib/actions";
import type { MenuConfig } from "@/lib/types";

export function Footer() {
  const [menuConfig, setMenuConfig] = useState<MenuConfig | null>(null);

  useEffect(() => {
    getMenuConfig().then(setMenuConfig);
  }, []);

  const navLinks = menuConfig 
    ? staticNavLinks.filter(link => {
        const key = link.label.toLowerCase().replace(/ & /g, 'And').replace(/\s/g, '');
        if (key === "aboutus") return menuConfig.aboutUs?.enabled ?? true;
        if (key === "newsandevents") return menuConfig.newsAndEvents?.enabled ?? true;
        if (key === 'faq') return menuConfig.faq?.enabled;
        if (key === 'student') return menuConfig.student?.enabled;
        return menuConfig[key as keyof MenuConfig]?.enabled ?? true;
      })
    : [];


  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} St. Lassalle. All Rights Reserved.
          </p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        {navLinks.map((link) => (
            <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
            {link.label}
            </Link>
        ))}
        <Link
            href="/admin"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
            Admin Login
        </Link>
        <Link
            href="/teachers/login"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
            Staff Login
        </Link>
         {menuConfig?.student?.enabled && (
          <Link
              href="/student/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
              Student Login
          </Link>
        )}
        </nav>
      </div>
    </footer>
  );
}
