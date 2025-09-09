
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { TeacherClass } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

export default function AttendancePage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [teacherClasses, setTeacherClasses] = useState<TeacherClass[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const teacher = await getLoggedInTeacher();
            if (teacher) {
                const classes = await getClassSubjects(teacher.id);
                setTeacherClasses(classes);
                if (classes.length > 0) {
                    setSelectedClassId(classes[0].id);
                }
            }
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const selectedClass = teacherClasses.find(c => c.id === selectedClassId);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Attendance</h1>
                <p className="mt-1 text-muted-foreground">
                    Mark daily attendance for your classes.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Take Attendance</CardTitle>
                            <CardDescription>
                                Select a class and mark the attendance for today, {format(new Date(), "PPP")}.
                            </CardDescription>
                        </div>
                        {isLoading ? (
                            <Skeleton className="h-10 w-full md:w-[250px]" />
                        ) : (
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[250px]">
                                    <SelectValue placeholder="Select a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {teacherClasses.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.name} - {c.subject}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                         <div className="space-y-2">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ) : selectedClass ? (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Roll No.</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {selectedClass.students.map((student) => (
                                        <TableRow key={student.id}>
                                            <TableCell>{student.rollNumber}</TableCell>
                                            <TableCell className="font-medium">{student.name}</TableCell>
                                            <TableCell className="text-right">
                                                <RadioGroup defaultValue="present" className="flex justify-end gap-4">
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="present" id={`present-${student.id}`} />
                                                        <Label htmlFor={`present-${student.id}`}>Present</Label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="absent" id={`absent-${student.id}`} />
                                                        <Label htmlFor={`absent-${student.id}`}>Absent</Label>
                                                    </div>
                                                </RadioGroup>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <div className="flex justify-end mt-6">
                                <Button>Submit Attendance</Button>
                            </div>
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class to take attendance.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
