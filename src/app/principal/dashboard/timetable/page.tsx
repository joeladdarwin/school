
"use client";

import { useState } from 'react';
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
import { getTimetableByTeacher } from "@/lib/mock-data";
import type { Timetable, TimetableSession } from "@/lib/types";
import { cn } from "@/lib/utils";

const teacherIds = Array.from({ length: 10 }, (_, i) => `Teacher${i + 1}`);

export default function PrincipalTimetablePage() {
    const [selectedTeacher, setSelectedTeacher] = useState<string | undefined>(teacherIds[0]);
    const [timetable, setTimetable] = useState<Timetable[] | null>(getTimetableByTeacher(teacherIds[0]));

    const handleTeacherChange = (teacherId: string) => {
        setSelectedTeacher(teacherId);
        const newTimetable = getTimetableByTeacher(teacherId);
        setTimetable(newTimetable);
    };
    
    const renderCell = (session: TimetableSession) => {
        const subject = session.subject || "Free Period";
        return (
            <TableCell 
                className={cn(
                    (subject.toLowerCase().includes('break')) && 'font-semibold text-muted-foreground'
                )}
            >
                {subject} {session.class && `- ${session.class}`}
            </TableCell>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">View Teacher Timetables</h1>
                <p className="mt-1 text-muted-foreground">
                    Select a teacher to view their weekly schedule.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                         <div>
                            <CardTitle>Teacher Schedule</CardTitle>
                            <CardDescription>
                                Select a teacher from the dropdown to see their timetable.
                            </CardDescription>
                        </div>
                        <Select value={selectedTeacher} onValueChange={handleTeacherChange}>
                            <SelectTrigger className="w-full md:w-[250px]">
                                <SelectValue placeholder="Select a teacher" />
                            </SelectTrigger>
                            <SelectContent>
                                {teacherIds.map((id) => (
                                    <SelectItem key={id} value={id}>
                                        {id}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    {timetable ? (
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
                                            {renderCell(row.mon)}
                                            {renderCell(row.tue)}
                                            {renderCell(row.wed)}
                                            {renderCell(row.thu)}
                                            {renderCell(row.fri)}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                         <p className="text-center text-muted-foreground py-8">Please select a teacher to view their timetable.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
