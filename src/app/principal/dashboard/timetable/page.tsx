
"use client";

import { useState, useMemo } from 'react';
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
import type { MasterTimetable, ClassTimetable, ClassSession } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_CLASSES = [
    "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"
];

export default function PrincipalTimetablePage() {
    const [selectedClass, setSelectedClass] = useState<string | undefined>(ALL_CLASSES[0]);
    
    const masterTimetable: MasterTimetable = useMemo(() => getMasterTimetable(), []);
    
    const classTimetable: ClassTimetable | null = useMemo(() => {
        return selectedClass ? masterTimetable[selectedClass] : null;
    }, [selectedClass, masterTimetable]);
    
    const timeSlots = useMemo(() => {
        if (!classTimetable) return [];
        // Assuming all sections have the same time slots, get them from the first section
        const firstSectionKey = Object.keys(classTimetable)[0];
        return firstSectionKey ? Object.keys(classTimetable[firstSectionKey].mon) : [];
    }, [classTimetable]);

    const sections = useMemo(() => {
        return classTimetable ? Object.keys(classTimetable).sort() : [];
    }, [classTimetable]);


    const renderCell = (session: ClassSession | undefined) => {
        if (!session || !session.subject) {
            return <TableCell className="text-muted-foreground"></TableCell>;
        }
        if (session.isBreak) {
            return <TableCell className="font-semibold text-center text-muted-foreground bg-muted/50">{session.subject}</TableCell>
        }
        return (
            <TableCell>
                <div className="font-semibold">{session.subject}</div>
                <div className="text-xs text-muted-foreground">{session.teacher}</div>
            </TableCell>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Master Timetable</h1>
                <p className="mt-1 text-muted-foreground">
                    Select a class to view the weekly schedule for all its sections.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                         <div>
                            <CardTitle>Class Schedule</CardTitle>
                            <CardDescription>
                                Select a class from the dropdown to see its complete timetable.
                            </CardDescription>
                        </div>
                        <Select value={selectedClass} onValueChange={setSelectedClass}>
                            <SelectTrigger className="w-full md:w-[250px]">
                                <SelectValue placeholder="Select a class" />
                            </SelectTrigger>
                            <SelectContent>
                                {ALL_CLASSES.map((id) => (
                                    <SelectItem key={id} value={id}>
                                        {id}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    {classTimetable ? (
                        <div className="overflow-x-auto">
                            {sections.map(section => (
                                <div key={section} className="mb-12">
                                     <h3 className="text-lg font-bold font-headline mb-2">Section: {section}</h3>
                                     <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="font-bold w-[120px]">Time</TableHead>
                                                <TableHead className="font-bold">Monday</TableHead>
                                                <TableHead className="font-bold">Tuesday</TableHead>
                                                <TableHead className="font-bold">Wednesday</TableHead>
                                                <TableHead className="font-bold">Thursday</TableHead>
                                                <TableHead className="font-bold">Friday</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {timeSlots.map((time, index) => (
                                                 <TableRow key={index} className={cn(classTimetable[section].mon[time]?.isBreak && 'bg-muted/10')}>
                                                    <TableCell className="font-medium whitespace-nowrap">{time}</TableCell>
                                                    {renderCell(classTimetable[section]?.mon[time])}
                                                    {renderCell(classTimetable[section]?.tue[time])}
                                                    {renderCell(classTimetable[section]?.wed[time])}
                                                    {renderCell(classTimetable[section]?.thu[time])}
                                                    {renderCell(classTimetable[section]?.fri[time])}
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            ))}
                        </div>
                    ) : (
                         <p className="text-center text-muted-foreground py-8">Please select a class to view its timetable.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

