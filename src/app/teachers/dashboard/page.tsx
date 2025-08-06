
'use client';

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { getTimetableByTeacher } from "@/lib/mock-data";
import type { Timetable, TimetableSession } from "@/lib/types";

type SessionInfo = {
    day: string;
    time: string;
    subject: string;
};

export default function TeacherDashboardPage() {
    const [isRemarksModalOpen, setIsRemarksModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<SessionInfo | null>(null);
    const [timetable, setTimetable] = useState<Timetable[] | null>(null);
    const [teacherName, setTeacherName] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedUsername = localStorage.getItem('teacherUsername');
            setTeacherName(storedUsername);
            if (storedUsername) {
                const tt = getTimetableByTeacher(storedUsername);
                setTimetable(tt);
            }
        }
    }, []);

    const handleOpenRemarksModal = (day: string, time: string, subject: string) => {
        if (subject.toLowerCase().includes('break') || subject.toLowerCase().includes('free') || subject.toLowerCase().includes('correction')) {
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
    
    const renderCell = (day: string, time: string, session: TimetableSession) => {
        const subject = session.subject || "Free Period";
        const isActionable = !subject.toLowerCase().includes('break') && !subject.toLowerCase().includes('free') && !subject.toLowerCase().includes('correction') && session.subject;
        
        return (
            <TableCell 
                className={cn(
                    "relative group",
                    (subject.toLowerCase().includes('break')) && 'font-semibold text-muted-foreground'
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
                                        {renderCell('Monday', row.time, row.mon)}
                                        {renderCell('Tuesday', row.time, row.tue)}
                                        {renderCell('Wednesday', row.time, row.wed)}
                                        {renderCell('Thursday', row.time, row.thu)}
                                        {renderCell('Friday', row.time, row.fri)}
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
