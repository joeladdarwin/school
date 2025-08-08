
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle } from 'lucide-react';
import { mockTeacherClasses } from "@/lib/mock-data";
import type { Student, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type ClassAndSectionsMap = { [key: string]: string[] };

export default function ManageStudentsPage() {
    const [classes, setClasses] = useState<TeacherClass[]>(mockTeacherClasses);
    
    // Form state for student list
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const { toast } = useToast();

    // State for the new student popup form
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        fatherGuardianName: '',
        dateOfBirth: '',
        contactNumber: '',
        contactName: '',
        address: '',
        alternateContactNumber: '',
        bloodGroup: '',
        hasSibling: 'no',
        siblingName: '',
        siblingClass: '',
        siblingSection: '',
    });
    const [targetClassId, setTargetClassId] = useState<string | undefined>();
    const [newStudentRoll, setNewStudentRoll] = useState('');

    
    const selectedClassStudents = useMemo(() => {
        const selClass = classes.find(c => c.id === selectedClassId);
        return selClass ? selClass.students.sort((a, b) => a.rollNumber - b.rollNumber) : [];
    }, [selectedClassId, classes]);

    const handleFormInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id: string, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSiblingClassChange = (value: string) => {
        setFormData(prev => ({ ...prev, siblingClass: value, siblingSection: '' })); // Reset section on class change
    };

    const handleAddStudent = () => {
        if (!targetClassId || !formData.firstName || !newStudentRoll) {
            toast({
                title: 'Error',
                description: 'Please select a class and fill all required student details.',
                variant: 'destructive',
            });
            return;
        }

        const newStudent: Student = {
            id: `stud-${Date.now()}`,
            name: [formData.firstName, formData.middleName, formData.lastName].filter(Boolean).join(' '),
            rollNumber: parseInt(newStudentRoll, 10),
            // Add other fields from formData here if needed for the student object
        };
        
        setClasses(prevClasses => 
            prevClasses.map(c => {
                if (c.id === targetClassId) {
                    return { ...c, students: [...c.students, newStudent] };
                }
                return c;
            })
        );
        
        toast({
            title: 'Student Added',
            description: `${newStudent.name} has been added to the class.`,
        });

        // Reset form and close modal
        setIsModalOpen(false);
        setFormData({
            firstName: '', middleName: '', lastName: '', fatherGuardianName: '',
            dateOfBirth: '', contactNumber: '', contactName: '', address: '',
            alternateContactNumber: '', bloodGroup: '', hasSibling: 'no',
            siblingName: '', siblingClass: '', siblingSection: '',
        });
        setTargetClassId(undefined);
        setNewStudentRoll('');
    };
    
    const { siblingClasses, siblingSectionsMap } = useMemo(() => {
        const classMap: ClassAndSectionsMap = {};
        mockTeacherClasses.forEach(cls => {
            const parts = cls.name.split(', ');
            const standard = parts[0]; // "Std 10"
            const section = parts[1]; // "A Section"
            if (!classMap[standard]) {
                classMap[standard] = [];
            }
            if (section) {
                classMap[standard].push(section);
            }
        });
        return {
            siblingClasses: Object.keys(classMap).sort(),
            siblingSectionsMap: classMap,
        };
    }, []);

    const availableSiblingSections = useMemo(() => {
        return formData.siblingClass ? siblingSectionsMap[formData.siblingClass] || [] : [];
    }, [formData.siblingClass, siblingSectionsMap]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Students</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new students to a specific class and section.
                </p>
            </div>
            
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div>
                            <CardTitle>Student List</CardTitle>
                            <CardDescription>Select a class to see the list of enrolled students.</CardDescription>
                        </div>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add New Student
                            </Button>
                        </DialogTrigger>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4">
                           <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[300px]">
                                    <SelectValue placeholder="Select a class to view students..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map(c => (
                                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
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

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Enroll New Student</DialogTitle>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="targetClassId">Assign to Class</Label>
                                <Select value={targetClassId} onValueChange={setTargetClassId}>
                                    <SelectTrigger id="targetClassId">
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
                                <Label htmlFor="studentRoll">Assign Roll Number</Label>
                                <Input id="studentRoll" type="number" placeholder="e.g., 45" value={newStudentRoll} onChange={(e) => setNewStudentRoll(e.target.value)} />
                            </div>
                        </div>
                        <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" value={formData.firstName} onChange={handleFormInputChange} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="middleName">Middle Name</Label>
                                <Input id="middleName" value={formData.middleName} onChange={handleFormInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" value={formData.lastName} onChange={handleFormInputChange} />
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="fatherGuardianName">Father/Guardian Name</Label>
                                <Input id="fatherGuardianName" value={formData.fatherGuardianName} onChange={handleFormInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                <Input id="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleFormInputChange} />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Textarea id="address" value={formData.address} onChange={handleFormInputChange} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="contactName">Emergency Contact Name</Label>
                                <Input id="contactName" value={formData.contactName} onChange={handleFormInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contactNumber">Emergency Contact Number</Label>
                                <Input id="contactNumber" type="tel" value={formData.contactNumber} onChange={handleFormInputChange} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                <Input id="alternateContactNumber" type="tel" value={formData.alternateContactNumber} onChange={handleFormInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bloodGroup">Blood Group</Label>
                                <Select value={formData.bloodGroup} onValueChange={(value) => handleSelectChange('bloodGroup', value)}>
                                    <SelectTrigger id="bloodGroup">
                                        <SelectValue placeholder="Select Blood Group" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {bloodGroups.map((group) => (
                                            <SelectItem key={group} value={group}>
                                                {group}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2 border-t pt-4">
                            <Label>Any Siblings in Our School?</Label>
                            <RadioGroup value={formData.hasSibling} onValueChange={(value) => handleSelectChange('hasSibling', value)} className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="yes" id="hasSibling-yes" />
                                    <Label htmlFor="hasSibling-yes">Yes</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="no" id="hasSibling-no" />
                                    <Label htmlFor="hasSibling-no">No</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        {formData.hasSibling === 'yes' && (
                            <div className="p-4 bg-muted/50 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2 md:col-span-3">
                                    <Label htmlFor="siblingName">Sibling's Name</Label>
                                    <Input id="siblingName" value={formData.siblingName} onChange={handleFormInputChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingClass">Class</Label>
                                    <Select value={formData.siblingClass} onValueChange={handleSiblingClassChange}>
                                        <SelectTrigger id="siblingClass">
                                            <SelectValue placeholder="Select Class" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {siblingClasses.map(cls => (
                                                <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingSection">Section</Label>
                                    <Select value={formData.siblingSection} onValueChange={(value) => handleSelectChange('siblingSection', value)} disabled={!formData.siblingClass}>
                                        <SelectTrigger id="siblingSection">
                                            <SelectValue placeholder="Select Section" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {availableSiblingSections.map(section => (
                                                <SelectItem key={section} value={section}>{section}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddStudent}>Enroll Student</Button>
                    </DialogFooter>
                 </DialogContent>
            </Dialog>
        </div>
    );
}
