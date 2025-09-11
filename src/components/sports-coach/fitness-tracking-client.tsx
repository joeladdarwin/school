
'use client'

import { useState, useEffect, useMemo, useTransition } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateStudentMedicalAction } from "@/lib/actions";
import type { TeacherClass, Student } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { differenceInYears } from "date-fns";
import { Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function FitnessTrackingClient({ initialClasses, initialStudents }: { initialClasses: TeacherClass[], initialStudents: Student[] }) {
    const [classes, setClasses] = useState<TeacherClass[]>(initialClasses);
    const [allStudents, setAllStudents] = useState<Student[]>(initialStudents);
    const [selectedClassId, setSelectedClassId] = useState<string>('');
    const [isPending, startTransition] = useTransition();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [medicalConditions, setMedicalConditions] = useState("");
    const { toast } = useToast();

    const selectedClass = useMemo(() => {
        return classes.find(c => c.id === selectedClassId);
    }, [selectedClassId, classes]);

    const studentsInSelectedClass = useMemo(() => {
        if (!selectedClass) return [];
        const studentIdsInClass = new Set(selectedClass.students.map(s => s.id));
        return allStudents.filter(s => studentIdsInClass.has(s.id));
    }, [selectedClass, allStudents]);

    const calculateAge = (dob: string | undefined): number | string => {
        if (!dob) return 'N/A';
        try {
            return differenceInYears(new Date(), new Date(dob));
        } catch {
            return 'N/A';
        }
    };
    
    const handleEditClick = (student: Student) => {
        setEditingStudent(student);
        setMedicalConditions(student.medicalConditions || "");
        setIsModalOpen(true);
    };

    const handleSaveMedicalInfo = async () => {
        if (!editingStudent || !selectedClassId) return;

        startTransition(async () => {
            const result = await updateStudentMedicalAction(selectedClassId, editingStudent.id, medicalConditions);
            if (result.success) {
                toast({ title: 'Success', description: 'Medical conditions updated successfully.' });
                // Note: Re-fetching is not happening here as the action modifies the data.
                // In a real app with more complex state, a re-fetch might be needed.
                const updatedStudents = allStudents.map(s => s.id === editingStudent.id ? {...s, medicalConditions} : s);
                setAllStudents(updatedStudents);
                setIsModalOpen(false);
            } else {
                toast({ title: 'Error', description: 'Failed to update medical conditions.', variant: 'destructive' });
            }
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Fitness Tracking</h1>
                <p className="mt-1 text-muted-foreground">
                    View student profiles and manage their medical information.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Student Profiles</CardTitle>
                            <CardDescription>Select a class and section to view student details.</CardDescription>
                        </div>
                        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                            <SelectTrigger className="w-full md:w-[300px]">
                                <SelectValue placeholder="Select a class..." />
                            </SelectTrigger>
                            <SelectContent>
                                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}, {c.section}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student ID</TableHead>
                                    <TableHead>Full Name</TableHead>
                                    <TableHead>Age</TableHead>
                                    <TableHead>Gender</TableHead>
                                    <TableHead>Medical Conditions</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isPending ? (
                                    Array.from({ length: 5 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell colSpan={6}><Skeleton className="h-8 w-full" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : studentsInSelectedClass.map(student => (
                                    <TableRow key={student.id}>
                                        <TableCell>{student.id.slice(-6)}</TableCell>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell>{calculateAge(student.dateOfBirth)}</TableCell>
                                        <TableCell>{student.gender || 'N/A'}</TableCell>
                                        <TableCell className="max-w-xs truncate">{student.medicalConditions || 'None'}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleEditClick(student)}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && !selectedClass && (
                                    <TableRow><TableCell colSpan={6} className="text-center h-24">Please select a class to view students.</TableCell></TableRow>
                                )}
                                 {!isPending && selectedClass && studentsInSelectedClass.length === 0 && (
                                    <TableRow><TableCell colSpan={6} className="text-center h-24">No students in this class.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Medical Conditions for {editingStudent?.name}</DialogTitle>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div><Label>Student ID:</Label> <span className="font-mono text-sm">{editingStudent?.id.slice(-6)}</span></div>
                            <div><Label>Full Name:</Label> <span className="font-semibold">{editingStudent?.name}</span></div>
                            <div><Label>Age:</Label> <span>{calculateAge(editingStudent?.dateOfBirth)}</span></div>
                             <div><Label>Gender:</Label> <span>{editingStudent?.gender || 'N/A'}</span></div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="medical-conditions">Medical Conditions / Allergies</Label>
                            <Textarea 
                                id="medical-conditions"
                                value={medicalConditions}
                                onChange={(e) => setMedicalConditions(e.target.value)}
                                placeholder="e.g., Asthma, peanut allergy, etc. Write 'None' if no conditions."
                                rows={5}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSaveMedicalInfo} disabled={isPending}>
                            {isPending ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
