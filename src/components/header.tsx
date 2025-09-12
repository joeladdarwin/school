
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import type { NavLink as NavLinkType, MenuConfig, LanguageConfig } from "@/lib/types";
import { getMenuConfig, getLanguageConfig } from "@/lib/actions";

import { useTranslation } from 'react-i18next';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

export function Header({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { i18n, t } = useTranslation();
  const [isClient, setIsClient] = useState(false);
  const [menuConfig, setMenuConfig] = useState<MenuConfig | null>(null);
  const [languageConfig, setLanguageConfig] = useState<LanguageConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
    const fetchConfigs = async () => {
        setLoading(true);
        const [menuData, langData] = await Promise.all([
            getMenuConfig(),
            getLanguageConfig()
        ]);
        setMenuConfig(menuData);
        setLanguageConfig(langData);
        setLoading(false);
    };
    fetchConfigs();
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  
  const navLinks = menuConfig 
    ? staticNavLinks.filter(link => {
        const key = link.labelKey as keyof MenuConfig;
        return menuConfig[key]?.enabled ?? true;
      })
    : [];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'ta', label: 'தமிழ்' },
    { value: 'hi', label: 'हिन्दी' },
    { value: 'ml', label: 'മലയാളം' },
  ];

  const secondaryLanguage = languageConfig?.secondLanguage
    ? languageOptions.find(lang => lang.value === languageConfig.secondLanguage)
    : null;


  const NavLink: React.FC<{ link: NavLinkType; isMobile?: boolean }> = ({ link, isMobile = false }) => {
    const hasSubLinks = link.subLinks && link.subLinks.length > 0;
    const isActive = hasSubLinks 
        ? link.subLinks.some(sub => pathname === sub.href)
        : pathname === link.href;

    if (hasSubLinks) {
        if (isMobile) {
            return (
                <div>
                    <span className="block py-2 text-lg text-foreground/80 font-semibold">{isClient ? t(link.labelKey) : link.label}</span>
                    <div className="pl-4 space-y-2">
                        {link.subLinks?.map(subLink => (
                            <Link
                                key={subLink.href}
                                href={subLink.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={cn(
                                    "block py-2 text-lg transition-colors hover:text-primary",
                                    pathname === subLink.href ? "text-primary font-semibold" : "text-foreground/80"
                                )}
                            >
                                {isClient ? t(subLink.labelKey) : subLink.label}
                            </Link>
                        ))}
                    </div>
                </div>
            );
        }
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className={cn(
                        "transition-colors hover:text-primary hover:bg-transparent p-0 h-auto text-sm",
                        isActive ? "text-primary font-semibold" : "text-foreground/80"
                    )}>
                        {isClient ? t(link.labelKey) : link.label}
                        <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {link.subLinks?.map(subLink => (
                        <DropdownMenuItem key={subLink.href} asChild>
                            <Link href={subLink.href}>{isClient ? t(subLink.labelKey) : subLink.label}</Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }
  
    return (
        <Link
        href={link.href}
        onClick={() => isMobile && setIsMenuOpen(false)}
        className={cn(
            "transition-colors hover:text-primary text-sm",
            isActive ? "text-primary font-semibold" : "text-foreground/80",
            isMobile && "block py-2 text-lg"
        )}
        >
        {isClient ? t(link.labelKey) : link.label}
        </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo schoolName={schoolName} logoUrl={logoUrl} />
        </div>
        
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="p-4">
                <div className="mb-8">
                  <Logo schoolName={schoolName} logoUrl={logoUrl} />
                </div>
                <nav className="flex flex-col space-y-4">
                  {!loading && navLinks.map((link) => (
                    <NavLink key={link.href} link={link} isMobile />
                  ))}
                </nav>
                <div className="mt-4">
                   {!loading && languageConfig?.enabled && secondaryLanguage && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                         <Button variant="outline">
                            {i18n.language.toUpperCase()}
                         </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                         <DropdownMenuItem onClick={() => changeLanguage('en')}>English</DropdownMenuItem>
                         <DropdownMenuItem onClick={() => changeLanguage(secondaryLanguage.value)}>{secondaryLanguage.label}</DropdownMenuItem>
                      </DropdownMenuContent>
                   </DropdownMenu>
                   )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="md:hidden flex-1">
                <Logo schoolName={schoolName} logoUrl={logoUrl} />
            </div>
            <nav className="hidden md:flex md:items-center md:gap-6">
                {!loading && navLinks.map((link) => (
                    <NavLink key={link.href} link={link} />
                ))}
            </nav>
            <div className="hidden md:flex">
               {!loading && languageConfig?.enabled && secondaryLanguage && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <Button variant="outline">
                        {i18n.language.toUpperCase()}
                     </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                     <DropdownMenuItem onClick={() => changeLanguage('en')}>English</DropdownMenuItem>
                     <DropdownMenuItem onClick={() => changeLanguage(secondaryLanguage.value)}>{secondaryLanguage.label}</DropdownMenuItem>
                  </DropdownMenuContent>
               </DropdownMenu>
               )}
            </div>
        </div>
      </div>
    </header>
  );
}
