
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { TeacherClass } from '@/lib/types';
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

const exams = ["Quarterly Exam", "Half-Yearly Exam", "Final Exam"];

export default function GradebookPage() {
    const [teacherClasses, setTeacherClasses] = useState<TeacherClass[]>([]);
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [selectedExam, setSelectedExam] = useState<string | undefined>(exams[0]);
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

    const selectedClass = useMemo(() => {
        return teacherClasses.find(c => c.id === selectedClassId);
    }, [selectedClassId, teacherClasses]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Gradebook</h1>
                <p className="mt-1 text-muted-foreground">
                    Enter and manage student marks for exams.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Marks Entry</CardTitle>
                            <CardDescription>
                                Select a class and an exam to enter student marks.
                            </CardDescription>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            {isLoading ? (
                                <>
                                    <Skeleton className="h-10 w-full md:w-[250px]" />
                                    <Skeleton className="h-10 w-full md:w-[200px]" />
                                </>
                            ) : (
                                <>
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
                                    <Select value={selectedExam} onValueChange={setSelectedExam}>
                                        <SelectTrigger className="w-full md:w-[200px]">
                                            <SelectValue placeholder="Select an exam" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {exams.map((exam) => (
                                                <SelectItem key={exam} value={exam}>
                                                    {exam}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </>
                            )}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-2">
                           <Skeleton className="h-12 w-full" />
                           <Skeleton className="h-10 w-full" />
                           <Skeleton className="h-10 w-full" />
                        </div>
                    ) : selectedClass && selectedExam ? (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Roll No.</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        <TableHead className="w-[150px]">Marks</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {selectedClass.students.map((student) => (
                                        <TableRow key={student.id}>
                                            <TableCell>{student.rollNumber}</TableCell>
                                            <TableCell className="font-medium">{student.name}</TableCell>
                                            <TableCell>
                                                <Input type="number" placeholder="Enter marks" max={100} min={0} />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <div className="flex justify-end mt-6">
                                <Button>Save Marks</Button>
                            </div>
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class and an exam to enter marks.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
