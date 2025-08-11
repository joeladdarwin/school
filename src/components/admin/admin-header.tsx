
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LogOut, Menu, ExternalLink, Settings, Bug } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AdminNav } from "./admin-nav";
import { useState, useMemo } from "react";
import { ThemeToggle } from "../theme-toggle";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function AdminHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = () => {
    // In a real app, you would invalidate the session here.
    window.location.href = '/';
  };

  const previewUrl = useMemo(() => {
    const mappings: Record<string, string> = {
      '/admin/dashboard': '/',
      '/admin/dashboard/home': '/',
      '/admin/dashboard/about': '/about',
      '/admin/dashboard/academics': '/academics',
      '/admin/dashboard/achievements': '/achievements',
      '/admin/dashboard/admissions': '/admissions',
      '/admin/dashboard/news': '/news',
      '/admin/dashboard/upcoming-events': '/news/upcoming',
      '/admin/dashboard/contact': '/contact',
    };
    return mappings[pathname] || null;
  }, [pathname]);


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
            <div className="md:hidden">
                 <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="icon">
                        <Menu className="h-4 w-4" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-64 bg-background border-r-0">
                      <div className="p-4 border-b">
                        <Logo />
                      </div>
                      <div onClick={() => setIsSheetOpen(false)}>
                        <AdminNav />
                      </div>
                    </SheetContent>
                  </Sheet>
            </div>
            <div className="hidden md:block text-lg font-semibold">
              Dashboard
            </div>
        </div>
        <div className="flex-1 md:flex-none flex justify-end items-center gap-2">
            {previewUrl && (
              <Button asChild variant="outline">
                <Link href={previewUrl} target="_blank">
                  Preview
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/admin/dashboard/settings">
                <Settings className="mr-2 h-4 w-4" />
                Site Setting
              </Link>
            </Button>
             <Button asChild variant="outline">
                <a href="mailto:joeladdarwin@gmail.com?subject=Website Issue Report">
                    <Bug className="mr-2 h-4 w-4" />
                    Report Issue
                </a>
            </Button>
            <ThemeToggle />
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="ghost">
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure to logout?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will end your current session and you will be redirected to the public website.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>No</AlertDialogCancel>
                        <AlertDialogAction onClick={handleLogout}>Yes</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </div>
    </header>
  );
}
