
"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { navLinks } from "@/lib/mock-data";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

export function Footer() {
  const { t } = useTranslation();
  const [isClient, setIsClient] = useState(false);
  const [showAdminLink, setShowAdminLink] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleDoubleClick = () => {
    setShowAdminLink(true);
  };

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p 
            className="text-center text-sm leading-loose text-muted-foreground md:text-left"
            onDoubleClick={handleDoubleClick}
          >
            © {new Date().getFullYear()} St. Lassalle. All Rights Reserved.
          </p>
        </div>
        {isClient && (
            <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {navLinks.map((link) => (
                <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                {t(link.labelKey)}
                </Link>
            ))}
             {showAdminLink && (
                <Link
                    href="/admin"
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                    {t('adminPanel')}
                </Link>
            )}
            </nav>
        )}
      </div>
    </footer>
  );
}
