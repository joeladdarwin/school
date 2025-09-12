
'use client';

import Link from "next/link";
import { Logo } from "./logo";
import { useState, useEffect } from "react";
import { getMenuConfig, getStudentConfig, getCmsConfig } from "@/lib/actions";
import type { MenuConfig, StudentConfig, NavLink as NavLinkType, CmsConfig } from "@/lib/types";
import { useTranslation } from "react-i18next";

const staticNavLinks: NavLinkType[] = [
    { href: "/", label: "Home", labelKey: "home" },
    { href: "/about", label: "About Us", labelKey: "aboutUs" },
    { href: "/academics", label: "Academics", labelKey: "academics" },
    { href: "/achievements", label: "Achievements", labelKey: "achievements" },
    { href: "/admissions", label: "Admissions", labelKey: "admissions" },
    { 
        href: "/news", 
        label: "News & Events", 
        labelKey: "newsAndEvents",
        subLinks: [
            { href: "/news", label: "Existing Events", labelKey: "existingEvents" },
            { href: "/news/upcoming", label: "Upcoming Events", labelKey: "upcomingEvents" }
        ] 
    },
    { href: "/contact", label: "Contact", labelKey: "contact" },
    { href: "/faq", label: "FAQ", labelKey: "faq" },
];

export function Footer({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const { t } = useTranslation();
  const [isClient, setIsClient] = useState(false);
  const [menuConfig, setMenuConfig] = useState<MenuConfig | null>(null);
  const [studentConfig, setStudentConfig] = useState<StudentConfig | null>(null);
  const [cmsConfig, setCmsConfig] = useState<CmsConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
    const fetchConfigs = async () => {
      setLoading(true);
      const [menuData, studentData, cmsData] = await Promise.all([
        getMenuConfig(),
        getStudentConfig(),
        getCmsConfig()
      ]);
      setMenuConfig(menuData);
      setStudentConfig(studentData);
      setCmsConfig(cmsData);
      setLoading(false);
    };
    fetchConfigs();
  }, []);

  const navLinks = menuConfig 
    ? staticNavLinks.filter(link => {
        const key = link.labelKey as keyof MenuConfig;
        return menuConfig[key]?.enabled ?? true;
      })
    : [];

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo schoolName={schoolName} logoUrl={logoUrl} />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} {schoolName}. All Rights Reserved.
          </p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        {!loading && navLinks.map((link) => (
            <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
            {isClient ? t(link.labelKey) : link.label}
            </Link>
        ))}
        {!loading && (
          <>
            <Link
                href="/admin"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
                Admin Login
            </Link>
            {cmsConfig?.enabled && (
                <Link
                    href="/teachers/login"
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                    Staff Login
                </Link>
            )}
             {studentConfig?.enabled && (
              <Link
                  href="/student/login"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                  Student Login
              </Link>
            )}
          </>
        )}
        </nav>
      </div>
    </footer>
  );
}
