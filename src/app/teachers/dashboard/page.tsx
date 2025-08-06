
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const timetableData = [
    { time: '09:00 - 09:45', mon: 'Physics - XII A', tue: 'Free Period', wed: 'Physics - XII A', thu: 'Free Period', fri: 'Physics - XII A' },
    { time: '09:45 - 10:30', mon: 'Free Period', tue: 'Physics - XI B', wed: 'Free Period', thu: 'Physics - XI B', fri: 'Free Period' },
    { time: '10:30 - 10:40', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '10:40 - 11:25', mon: 'Physics - XI B', tue: 'Physics - XII A', wed: 'Physics - XI B', thu: 'Physics - XII A', fri: 'Physics - XI B' },
    { time: '11:25 - 12:10', mon: 'Science - IX C', tue: 'Free Period', wed: 'Science - IX C', thu: 'Free Period', fri: 'Correction Work' },
    { time: '12:10 - 12:40', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', isBreak: true },
    { time: '12:40 - 01:25', mon: 'Free Period', tue: 'Science - IX C', wed: 'Free Period', thu: 'Science - IX C', fri: 'Free Period' },
    { time: '01:25 - 02:10', mon: 'Correction Work', tue: 'Physics - XII A', wed: 'Correction Work', thu: 'Physics - XI B', fri: 'Physics - XII A' },
    { time: '02:10 - 02:20', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '02:20 - 03:05', mon: 'Free Period', tue: 'Free Period', wed: 'Free Period', thu: 'Free Period', fri: 'Free Period' },
    { time: '03:05 - 03:50', mon: 'Free Period', tue: 'Free Period', wed: 'Free Period', thu: 'Free Period', fri: 'Free Period' },
];

type SessionInfo = {
    day: string;
    time: string;
    subject: string;
};

export default function TeacherDashboardPage() {
    const [isRemarksModalOpen, setIsRemarksModalOpen] = useState(false);
    const [selectedSession, setSelectedSession] = useState<SessionInfo | null>(null);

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
    
    const renderCell = (day: string, time: string, subject: string) => {
        const isActionable = !subject.toLowerCase().includes('break') && !subject.toLowerCase().includes('free') && !subject.toLowerCase().includes('correction');
        
        return (
            <TableCell 
                className={cn(
                    "relative group",
                    (subject.toLowerCase().includes('break')) && 'font-semibold text-muted-foreground'
                )}
            >
                {subject}
                {isActionable && (
                    <Button 
                        variant="outline" 
                        size="sm" 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleOpenRemarksModal(day, time, subject)}
                    >
                        Remarks
                    </Button>
                )}
            </TableCell>
        )
    }

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Teacher Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to your dashboard. Here is your timetable for the week.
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
                                {timetableData.map((row, index) => (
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
