
"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LogOut, Menu, Bug, CalendarPlus, Calendar as CalendarIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LabAssistantNav } from "./lab-assistant-nav";
import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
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
import { getStaffDirectory } from "@/lib/actions";
import type { StaffMember } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { DateRange } from "react-day-picker";
import { Textarea } from "../ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";


export function LabAssistantHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [department, setDepartment] = useState<string>("");
  const [date, setDate] = useState<DateRange | undefined>();
  const [leaveDuration, setLeaveDuration] = useState<string | undefined>();
  const [leaveReason, setLeaveReason] = useState("");
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchStaffDetails = async () => {
        const teacherUsername = localStorage.getItem('teacherUsername'); // Using the same localStorage key
        if (teacherUsername) {
            const staffDirectory = await getStaffDirectory();
            const staffMember = staffDirectory.find(s => s.loginId === teacherUsername);
            if (staffMember && staffMember.department) {
                setDepartment(staffMember.department);
            }
        }
    };
    fetchStaffDetails();
  }, []);


  const handleLogout = () => {
    // In a real app, you would invalidate the session here.
    window.location.href = '/';
  };
  
  const resetLeaveModal = () => {
      setDate(undefined);
      setLeaveDuration(undefined);
      setLeaveReason("");
  }

  const handleLeaveModalOpenChange = (isOpen: boolean) => {
    setIsLeaveModalOpen(isOpen);
    if (!isOpen) {
        resetLeaveModal();
    }
  }

  const handleLeaveSubmit = () => {
    console.log("Leave application submitted:", { date, leaveDuration, leaveReason });
    toast({
        title: "Leave Request Submitted",
        description: "Your leave request has been sent for approval.",
    });
    handleLeaveModalOpenChange(false);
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
                        <LabAssistantNav />
                      </div>
                    </SheetContent>
                  </Sheet>
            </div>
            <div className="hidden md:block text-lg font-semibold">
              {department ? `${department} Lab Assistant Dashboard` : 'Lab Assistant Dashboard'}
            </div>
        </div>
        <div className="flex-1 md:flex-none flex justify-end items-center gap-2">
            <Dialog open={isLeaveModalOpen} onOpenChange={handleLeaveModalOpenChange}>
                <DialogTrigger asChild>
                    <Button variant="outline">
                        <CalendarPlus className="mr-2 h-4 w-4" />
                        Apply Leave
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Apply for Leave</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="leave-date" className="text-right">
                                Date(s)
                            </Label>
                            <div className="col-span-3">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            id="date"
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {date?.from ? (
                                                date.to ? (
                                                    <>
                                                        {format(date.from, "LLL dd, y")} -{" "}
                                                        {format(date.to, "LLL dd, y")}
                                                    </>
                                                ) : (
                                                    format(date.from, "LLL dd, y")
                                                )
                                            ) : (
                                                <span>Pick a date range</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            initialFocus
                                            mode="range"
                                            defaultMonth={date?.from}
                                            selected={date}
                                            onSelect={setDate}
                                            numberOfMonths={1}
                                            max={3}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="leave-type" className="text-right">
                                Duration
                            </Label>
                            <div className="col-span-3">
                                <Select value={leaveDuration} onValueChange={setLeaveDuration}>
                                    <SelectTrigger id="leave-type">
                                        <SelectValue placeholder="Select duration" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="first-half">First Half</SelectItem>
                                        <SelectItem value="second-half">Second Half</SelectItem>
                                        <SelectItem value="full-day">Full Day</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label htmlFor="leave-reason" className="text-right pt-2">
                                Reason
                            </Label>
                            <div className="col-span-3">
                                <Textarea
                                    id="leave-reason"
                                    value={leaveReason}
                                    onChange={(e) => setLeaveReason(e.target.value)}
                                    placeholder="Please provide a reason for your leave..."
                                    rows={4}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="secondary" onClick={() => handleLeaveModalOpenChange(false)}>Cancel</Button>
                        <Button type="submit" onClick={handleLeaveSubmit} disabled={!date || !leaveDuration || !leaveReason}>Submit</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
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
