
"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LogOut, Menu, Users, Bug } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LibrarianNav } from "./librarian-nav";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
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

export function LibrarianHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleLogout = () => {
    // In a real app, you would invalidate the session here.
    window.location.href = '/';
  };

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
                        <LibrarianNav />
                      </div>
                    </SheetContent>
                  </Sheet>
            </div>
            <div className="hidden md:block text-lg font-semibold">
              Librarian Dashboard
            </div>
        </div>
        <div className="flex-1 md:flex-none flex justify-end items-center gap-2">
            <Button asChild variant="outline">
                <Link href="/librarian/dashboard/track-members">
                    <Users className="mr-2 h-4 w-4" />
                    Track Members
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
