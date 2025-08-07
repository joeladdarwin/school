
'use client';

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { getMasterTimetable } from "@/lib/mock-data"; 
import type { Timetable, TimetableSession, MasterTimetable, SectionTimetable } from "@/lib/types";

type SessionInfo = {
    day: string;
    time: string;
    subject: string;
};

// Helper to extract a single teacher's timetable from the master schedule
function extractTeacherTimetable(master: MasterTimetable, teacherId: string): Timetable[] | null {
    if (!master || !teacherId) return null;

    const timeSlots = [
        "09:00 - 09:45", "09:45 - 10:30", "10:30 - 10:45", "10:45 - 11:30", "11:30 - 12:15",
        "12:15 - 12:30", "12:30 - 13:00", "13:00 - 13:45", "13:45 - 14:30", "14:30 - 14:45",
        "14:45 - 15:30", "15:30 - 16:15",
    ];
    const days: (keyof SectionTimetable)[] = ['mon', 'tue', 'wed', 'thu', 'fri'];

    const teacherTimetable: Timetable[] = timeSlots.map(time => {
        const row: Timetable = {
            time,
            mon: {}, tue: {}, wed: {}, thu: {}, fri: {},
            isBreak: ["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)
        };
        if(row.isBreak) {
             const breakName = time === "12:30 - 13:00" ? "Lunch Break" : "Tea Break";
             days.forEach(day => row[day] = { subject: breakName });
        }
        return row;
    });

    Object.values(master).forEach(classData => {
        Object.values(classData).forEach(sectionData => {
            days.forEach(day => {
                Object.entries(sectionData[day]).forEach(([time, session]) => {
                    if (session.teacher === teacherId) {
                        const timeIndex = timeSlots.indexOf(time);
                        if(timeIndex > -1) {
                           const standard = Object.keys(master).find(key => master[key] === classData)?.replace('Class ','');
                           const section = Object.keys(classData).find(key => classData[key] === sectionData);
                           teacherTimetable[timeIndex][day] = {
                               ...session,
                               class: `Std ${standard} ${section}`
                           };
                        }
                    }
                });
            });
        });
    });

    // Fill remaining empty slots with 'Free Period'
    teacherTimetable.forEach(row => {
        if (!row.isBreak) {
            days.forEach(day => {
                if (!row[day].subject) {
                    row[day] = { subject: 'Free Period' };
                }
            });
        }
    });

    return teacherTimetable;
}


export default function TeacherDashboardPage() {
    const [isRemarksModalOpen, setIsRemarksModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<SessionInfo | null>(null);
    const [timetable, setTimetable] = useState<Timetable[] | null>(null);
    const [teacherName, setTeacherName] = useState<string | null>(null);
    const [currentTime, setCurrentTime] = useState(new Date());

     useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000); // Update every minute

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUsername = localStorage.getItem('teacherUsername');
            setTeacherName(storedUsername);
            if (storedUsername) {
                const masterTimetable = getMasterTimetable();
                const tt = extractTeacherTimetable(masterTimetable, storedUsername);
                setTimetable(tt);
            }
        }
    }, []);

    const handleOpenRemarksModal = (day: string, time: string, subject: string) => {
        if (subject.toLowerCase().includes('break') || subject.toLowerCase().includes('free')) {
            return;
        }
        setSelectedSession({ day, time, subject });
        setIsRemarksModalOpen(true);
    };

    const handleRemarksSubmit = () => {
        // Here you would typically save the remarks to a database
        console.log("Saving remarks for", selectedSession);
        setIsRemarksModalOpen(false);
    };
    
    const renderCell = (day: string, dayKey: keyof Omit<Timetable, 'time' | 'isBreak'>, time: string, session: TimetableSession) => {
        const subject = session.subject || "Free Period";
        const isActionable = !subject.toLowerCase().includes('break') && !subject.toLowerCase().includes('free') && session.subject;
        
        const currentDayIndex = currentTime.getDay(); // Sunday: 0, Monday: 1...
        const timetableDayIndex = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].indexOf(day) + 1;
        const isToday = currentDayIndex === timetableDayIndex;
        
        let isCurrentSession = false;
        if (isToday) {
            const [start, end] = time.split(' - ');
            const [startHour, startMinute] = start.split(':').map(Number);
            const [endHour, endMinute] = end.split(':').map(Number);

            const startTime = new Date();
            startTime.setHours(startHour, startMinute, 0, 0);

            const endTime = new Date();
            endTime.setHours(endHour, endMinute, 0, 0);

            isCurrentSession = currentTime >= startTime && currentTime < endTime;
        }


        return (
            <TableCell 
                className={cn(
                    "relative group",
                    (subject.toLowerCase().includes('break')) && 'font-semibold text-muted-foreground',
                    isCurrentSession && 'bg-accent/30'
                )}
            >
                {subject} {session.class && `- ${session.class}`}
                {isActionable && (
                    <Button 
                        variant="outline" 
                        size="sm" 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleOpenRemarksModal(day, time, `${subject} - ${session.class}`)}
                    >
                        Remarks
                    </Button>
                )}
            </TableCell>
        )
    }

    if (!timetable) {
        return (
             <div className="space-y-8">
                 <div className="mb-8">
                    <h1 className="text-4xl font-bold font-headline">Teacher Dashboard</h1>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Loading timetable...
                    </p>
                </div>
             </div>
        )
    }

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Teacher Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome, {teacherName}. Here is your timetable for the week.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>This Week's Timetable</CardTitle>
                    <CardDescription>An overview of your scheduled classes and breaks for the week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="font-bold">Time</TableHead>
                                    <TableHead className="font-bold">Monday</TableHead>
                                    <TableHead className="font-bold">Tuesday</TableHead>
                                    <TableHead className="font-bold">Wednesday</TableHead>
                                    <TableHead className="font-bold">Thursday</TableHead>
                                    <TableHead className="font-bold">Friday</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {timetable.map((row, index) => (
                                    <TableRow key={index} className={cn(row.isBreak && 'bg-muted/50')}>
                                        <TableCell className="font-medium whitespace-nowrap">{row.time}</TableCell>
                                        {renderCell('Monday', 'mon', row.time, row.mon)}
                                        {renderCell('Tuesday', 'tue', row.time, row.tue)}
                                        {renderCell('Wednesday', 'wed', row.time, row.wed)}
                                        {renderCell('Thursday', 'thu', row.time, row.thu)}
                                        {renderCell('Friday', 'fri', row.time, row.fri)}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isRemarksModalOpen} onOpenChange={setIsRemarksModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Remarks for {selectedSession?.subject}</DialogTitle>
                        <DialogDescription>
                            {selectedSession?.day} at {selectedSession?.time}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="units-covered">Units Covered</Label>
                            <Textarea id="units-covered" placeholder="e.g., Chapter 5: Newton's Laws, sections 1-3" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="homework-given">Homework Given</Label>
                            <Textarea id="homework-given" placeholder="e.g., Read section 4 and answer questions 1-5 on page 62." />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                           <Button type="button" variant="secondary">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" onClick={handleRemarksSubmit}>Save Remarks</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
