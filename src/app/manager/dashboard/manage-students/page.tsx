
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { PlusCircle } from 'lucide-react';
import { mockTeacherClasses } from "@/lib/mock-data";
import type { Student, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function ManageStudentsPage() {
    const [classes, setClasses] = useState<TeacherClass[]>(mockTeacherClasses);
    
    // Form state
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [newStudentName, setNewStudentName] = useState('');
    const [newStudentRoll, setNewStudentRoll] = useState('');
    const { toast } = useToast();
    
    const selectedClassStudents = useMemo(() => {
        const selClass = classes.find(c => c.id === selectedClassId);
        return selClass ? selClass.students.sort((a, b) => a.rollNumber - b.rollNumber) : [];
    }, [selectedClassId, classes]);

    const handleAddStudent = () => {
        if (!selectedClassId || !newStudentName || !newStudentRoll) {
            toast({
                title: 'Error',
                description: 'Please select a class and fill all student details.',
                variant: 'destructive',
            });
            return;
        }

        const newStudent: Student = {
            id: `stud-${Date.now()}`,
            name: newStudentName,
            rollNumber: parseInt(newStudentRoll, 10),
        };
        
        setClasses(prevClasses => 
            prevClasses.map(c => {
                if (c.id === selectedClassId) {
                    return { ...c, students: [...c.students, newStudent] };
                }
                return c;
            })
        );
        
        toast({
            title: 'Student Added',
            description: `${newStudentName} has been added to the class.`,
        });

        // Reset form
        setNewStudentName('');
        setNewStudentRoll('');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Students</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new students to a specific class and section.
                </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                 <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Add New Student</CardTitle>
                        <CardDescription>Select a class and enter the student's details.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="classSelect">Class</Label>
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger id="classSelect">
                                    <SelectValue placeholder="Select a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map(c => (
                                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="studentName">Student Name</Label>
                            <Input id="studentName" placeholder="e.g., Rohan Kumar" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="studentRoll">Roll Number</Label>
                            <Input id="studentRoll" type="number" placeholder="e.g., 45" value={newStudentRoll} onChange={(e) => setNewStudentRoll(e.target.value)} />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleAddStudent} disabled={!selectedClassId}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Student
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Student List</CardTitle>
                        <CardDescription>Students in the selected class.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[500px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Roll No.</TableHead>
                                        <TableHead>Student Name</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {selectedClassStudents.length > 0 ? (
                                        selectedClassStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell>{student.rollNumber}</TableCell>
                                                <TableCell className="font-medium">{student.name}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={2} className="h-24 text-center">
                                                {selectedClassId ? 'No students in this class.' : 'Select a class to see students.'}
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
