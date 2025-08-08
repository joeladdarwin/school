
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LogOut, Menu, ExternalLink, CalendarPlus, Library } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { TeacherNav } from "./teacher-nav";
import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { DateRange } from "react-day-picker";
import { ThemeToggle } from "@/components/theme-toggle";
import { Textarea } from "../ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Input } from "../ui/input";

export function TeacherHeader() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  // State for leave modal
  const [date, setDate] = useState<DateRange | undefined>();
  const [leaveDuration, setLeaveDuration] = useState<string | undefined>();
  const [leaveReason, setLeaveReason] = useState("");
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  
  // State for resource modal
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [resource, setResource] = useState<string | undefined>();
  const [bookingDate, setBookingDate] = useState<Date | undefined>();
  const [bookingTime, setBookingTime] = useState("");
  const [bookingPurpose, setBookingPurpose] = useState("");


  const { toast } = useToast();

  const handleLogout = () => {
    // In a real app, you would invalidate the session here.
    window.location.href = '/';
  };
  
  // --- Leave Modal ---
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
    // In a real app, you would handle the leave submission logic here.
    console.log("Leave application submitted:", { date, leaveDuration, leaveReason });
    toast({
        title: "Leave Request Submitted",
        description: "Your leave request has been sent for approval.",
    });
    handleLeaveModalOpenChange(false);
  };
  
  // --- Resource Modal ---
  const resetResourceModal = () => {
      setResource(undefined);
      setBookingDate(undefined);
      setBookingTime("");
      setBookingPurpose("");
  }
  
  const handleResourceModalOpenChange = (isOpen: boolean) => {
      setIsResourceModalOpen(isOpen);
      if(!isOpen) {
          resetResourceModal();
      }
  }
  
  const handleResourceSubmit = () => {
      console.log("Resource booking submitted:", { resource, bookingDate, bookingTime, bookingPurpose });
      toast({
          title: "Resource Request Submitted",
          description: `Your request to book the ${resource} has been sent for approval.`,
      });
      handleResourceModalOpenChange(false);
  }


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
                        <TeacherNav />
                      </div>
                    </SheetContent>
                  </Sheet>
            </div>
            <div className="hidden md:block text-lg font-semibold">
              Teacher Dashboard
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
                                 <Calendar
                                    mode="range"
                                    selected={date}
                                    onSelect={setDate}
                                    className="rounded-md border w-auto inline-block"
                                    max={3}
                                />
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
            
            <Dialog open={isResourceModalOpen} onOpenChange={handleResourceModalOpenChange}>
                <DialogTrigger asChild>
                    <Button variant="outline">
                        <Library className="mr-2 h-4 w-4" />
                        Book Resource
                    </Button>
                </DialogTrigger>
                 <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Book a School Resource</DialogTitle>
                        <DialogDescription>
                            Request to book a shared resource like the auditorium or sports ground.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="resource-type" className="text-right">
                                Resource
                            </Label>
                            <div className="col-span-3">
                                <Select value={resource} onValueChange={setResource}>
                                    <SelectTrigger id="resource-type">
                                        <SelectValue placeholder="Select a resource" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Auditorium">Auditorium</SelectItem>
                                        <SelectItem value="Sports Ground">Sports Ground</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="booking-date" className="text-right">
                                Date
                            </Label>
                            <div className="col-span-3">
                                <Calendar
                                    mode="single"
                                    selected={bookingDate}
                                    onSelect={setBookingDate}
                                    className="rounded-md border w-auto inline-block"
                                    disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 2))}
                                />
                            </div>
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="booking-time" className="text-right">
                                Time
                            </Label>
                            <Input id="booking-time" type="time" className="col-span-3" value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label htmlFor="booking-purpose" className="text-right pt-2">
                                Purpose
                            </Label>
                            <div className="col-span-3">
                                <Textarea
                                    id="booking-purpose"
                                    value={bookingPurpose}
                                    onChange={(e) => setBookingPurpose(e.target.value)}
                                    placeholder="e.g., Annual day practice for Class 10"
                                    rows={3}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="secondary" onClick={() => handleResourceModalOpenChange(false)}>Cancel</Button>
                        <Button type="submit" onClick={handleResourceSubmit} disabled={!resource || !bookingDate || !bookingTime || !bookingPurpose}>Submit Request</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <ThemeToggle />

            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
        </div>
      </div>
    </header>
  );
}
