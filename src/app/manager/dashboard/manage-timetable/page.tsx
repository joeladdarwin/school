
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { getMasterTimetable } from "@/lib/mock-data";
import type { MasterTimetable, SectionTimetable, ClassSession } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_CLASSES = [
    "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"
];
const ALL_SECTIONS = ["A", "B", "C", "D"];
const DAYS_OF_WEEK = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const DAY_HEADERS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = [
    "09:00 - 09:45",
    "09:45 - 10:30",
    "10:30 - 10:45", // Tea Break
    "10:45 - 11:30",
    "11:30 - 12:15",
    "12:15 - 12:30", // Short period before lunch
    "12:30 - 13:00", // Lunch Break
    "13:00 - 13:45",
    "13:45 - 14:30",
    "14:30 - 14:45", // Tea Break
    "14:45 - 15:30",
    "15:30 - 16:15",
];

const subjectColors: Record<string, string> = {
    'English': 'bg-blue-100 text-blue-800',
    'Tamil': 'bg-green-100 text-green-800',
    'Maths': 'bg-yellow-100 text-yellow-800',
    'Physics': 'bg-purple-100 text-purple-800',
    'Social': 'bg-orange-100 text-orange-800',
    'Chemistry': 'bg-pink-100 text-pink-800',
    'Computer Sci': 'bg-gray-200 text-gray-800',
    'Free': 'bg-accent/20 text-accent-foreground/80',
    'Break': 'bg-muted/50'
};

const formatTime12Hour = (time24: string): string => {
    if (!time24 || !time24.includes(' - ')) return time24;
    const [start, end] = time24.split(' - ');
    const formatPart = (part: string) => {
        const [hours, minutes] = part.split(':').map(Number);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
        return `${formattedHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    }
    return `${formatPart(start)} - ${formatPart(end)}`;
};

export default function ManageTimetablePage() {
    const [masterTimetable, setMasterTimetable] = useState<MasterTimetable>({});
    const [selectedClass, setSelectedClass] = useState<string | undefined>(ALL_CLASSES[0]);
    const [selectedSection, setSelectedSection] = useState<string | undefined>(ALL_SECTIONS[0]);
    
    useEffect(() => {
        setMasterTimetable(getMasterTimetable());
    }, []);

    const sectionTimetable: SectionTimetable | null = useMemo(() => {
        if (!selectedClass || !selectedSection) return null;
        return masterTimetable[selectedClass]?.[selectedSection] || null;
    }, [selectedClass, selectedSection, masterTimetable]);
    
    const renderCell = (session: ClassSession | undefined) => {
        if (!session) {
            return <div className="p-2 h-16"></div>;
        }
        
        const isBreak = session.isBreak || false;
        const subject = session.subject || 'Free';
        const colorClass = subjectColors[isBreak ? 'Break' : subject] || 'bg-gray-100 text-gray-800';

        return (
            <div className={cn("p-2 rounded-md h-full flex flex-col justify-center", colorClass)}>
                 <div className="font-semibold text-sm">{subject}</div>
                 {!isBreak && session.teacher && <div className="text-xs text-muted-foreground">{session.teacher}</div>}
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Timetable</h1>
                <p className="mt-1 text-muted-foreground">
                    View the weekly schedule for any class and section.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                         <div>
                            <CardTitle>Class Timetable</CardTitle>
                            <CardDescription>
                                Select a class and section to see the detailed weekly schedule.
                            </CardDescription>
                        </div>
                        <div className="flex gap-4">
                            <Select value={selectedClass} onValueChange={setSelectedClass}>
                                <SelectTrigger className="w-full md:w-[200px]">
                                    <SelectValue placeholder="Select Class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ALL_CLASSES.map((cls) => (
                                        <SelectItem key={cls} value={cls}>
                                            {cls}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={selectedSection} onValueChange={setSelectedSection}>
                                <SelectTrigger className="w-full md:w-[200px]">
                                    <SelectValue placeholder="Select Section" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ALL_SECTIONS.map((sec) => (
                                        <SelectItem key={sec} value={sec}>
                                            {sec} Section
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {sectionTimetable ? (
                        <div className="overflow-x-auto">
                           <Table className="min-w-full border">
                              <TableHeader>
                                  <TableRow>
                                      <TableHead className="font-bold w-[160px] border-r">Time</TableHead>
                                      {DAY_HEADERS.map((day) => (
                                        <TableHead key={day} className="font-bold text-center">{day}</TableHead>
                                      ))}
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                  {timeSlots.map((time) => {
                                      const isBreak = sectionTimetable.mon[time]?.isBreak;
                                      return (
                                           <TableRow key={time} className={cn(isBreak && "bg-muted/50")}>
                                              <TableCell className="font-medium whitespace-nowrap border-r">
                                                {formatTime12Hour(time)}
                                              </TableCell>
                                              {DAYS_OF_WEEK.map((day) => (
                                                  <TableCell key={day} className="p-1">
                                                     {renderCell(sectionTimetable[day]?.[time])}
                                                  </TableCell>
                                              ))}
                                          </TableRow>
                                      )
                                  })}
                              </TableBody>
                          </Table>
                        </div>
                    ) : (
                         <p className="text-center text-muted-foreground py-8">Please select a class and section to view the timetable.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
