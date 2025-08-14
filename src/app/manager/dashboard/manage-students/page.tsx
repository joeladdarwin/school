
"use client";

import { useState, useMemo, useEffect } from 'react';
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
import { PlusCircle, Edit } from 'lucide-react';
import { getClasses } from "@/lib/actions";
import type { Student, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const communityCategories = ["OC", "BC", "MBC", "SC", "ST"];


type ClassAndSectionsMap = { [key: string]: string[] };

export default function ManageStudentsPage() {
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    
    // Form state for student list
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const { toast } = useToast();

    // State for the new/edit student popup form
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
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
        caste: '',
        community: '',
        hasSibling: 'no',
        siblingName: '',
        siblingClass: '',
        siblingSection: '',
    });
    const [targetClassId, setTargetClassId] = useState<string | undefined>();
    const [newStudentRoll, setNewStudentRoll] = useState('');

    useEffect(() => {
        getClasses().then(setClasses);
    }, []);
    
    const selectedClassStudents = useMemo(() => {
        const selClass = classes.find(c => c.id === selectedClassId);
        return selClass ? selClass.students.sort((a, b) => a.rollNumber - b.rollNumber) : [];
    }, [selectedClassId, classes]);

    const resetForm = () => {
        setFormData({
            firstName: '', middleName: '', lastName: '', fatherGuardianName: '',
            dateOfBirth: '', contactNumber: '', contactName: '', address: '',
            alternateContactNumber: '', bloodGroup: '', caste: '', community: '',
            hasSibling: 'no', siblingName: '', siblingClass: '', siblingSection: '',
        });
        setTargetClassId(undefined);
        setNewStudentRoll('');
        setEditingStudent(null);
    }
    
    const openAddModal = () => {
        resetForm();
        setIsModalOpen(true);
    };

    const openEditModal = (student: Student) => {
        setEditingStudent(student);
        setFormData({
            firstName: student.firstName,
            middleName: student.middleName,
            lastName: student.lastName,
            fatherGuardianName: student.fatherGuardianName,
            dateOfBirth: student.dateOfBirth,
            contactNumber: student.contactNumber,
            contactName: student.contactName,
            address: student.address,
            alternateContactNumber: student.alternateContactNumber,
            bloodGroup: student.bloodGroup,
            caste: student.caste,
            community: student.community,
            hasSibling: student.hasSibling,
            siblingName: student.siblingName,
            siblingClass: student.siblingClass,
            siblingSection: student.siblingSection,
        });
        setTargetClassId(selectedClassId);
        setNewStudentRoll(String(student.rollNumber));
        setIsModalOpen(true);
    };
    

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

    const handleSaveStudent = () => {
        if (!targetClassId || !formData.firstName || !newStudentRoll) {
            toast({
                title: 'Error',
                description: 'Please select a class and fill all required student details.',
                variant: 'destructive',
            });
            return;
        }

        const studentData = {
            id: editingStudent ? editingStudent.id : `stud-${Date.now()}`,
            name: [formData.firstName, formData.middleName, formData.lastName].filter(Boolean).join(' '),
            rollNumber: parseInt(newStudentRoll, 10),
            ...formData,
        };
        
        setClasses(prevClasses => {
            let classesWithStudentRemoved: TeacherClass[] = prevClasses;
            // If editing, first remove the student from all classes
            if (editingStudent) {
                classesWithStudentRemoved = prevClasses.map(c => ({
                    ...c,
                    students: c.students.filter(s => s.id !== editingStudent.id)
                }));
            }
             // Now, add the student (new or updated) to the target class
            return classesWithStudentRemoved.map(c => {
                if (c.id === targetClassId) {
                    return {
                        ...c,
                        students: [...c.students, studentData]
                    };
                }
                return c;
            });
        });
        
        toast({
            title: editingStudent ? 'Student Updated' : 'Student Added',
            description: `${studentData.name} has been successfully ${editingStudent ? 'updated' : 'added'}.`,
        });

        // Reset form and close modal
        setIsModalOpen(false);
        resetForm();
    };
    
    const { siblingClasses, siblingSectionsMap } = useMemo(() => {
        const classMap: { [standard: string]: string[] } = {};
        classes.forEach(cls => {
            if (!cls.section) return;
            const standardName = cls.name;
            if (!classMap[standardName]) {
                classMap[standardName] = [];
            }
            if (!classMap[standardName].includes(cls.section)) {
                classMap[standardName].push(cls.section);
            }
        });

        Object.keys(classMap).forEach(std => classMap[std].sort());
        
        return {
            siblingClasses: Object.keys(classMap).sort((a,b) => (parseInt(a.replace(/\D/g, '')) || 0) - (parseInt(b.replace(/\D/g, '')) || 0)),
            siblingSectionsMap: classMap,
        };
    }, [classes]);

    const availableSiblingSections = useMemo(() => {
        return siblingSectionsMap[formData.siblingClass] || [];
    }, [formData.siblingClass, siblingSectionsMap]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Students</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new students to a specific class and section, or edit existing student details.
                </p>
            </div>
            
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <div>
                            <CardTitle>Student List</CardTitle>
                            <CardDescription>Select a class to see the list of enrolled students.</CardDescription>
                        </div>
                        <Button onClick={openAddModal}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Student
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4">
                           <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[300px]">
                                    <SelectValue placeholder="Select a class to view students..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map(c => (
                                        <SelectItem key={c.id} value={c.id}>{c.name}, {c.section} Section</SelectItem>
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
                                        <TableHead>Contact Number</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {selectedClassStudents.length > 0 ? (
                                        selectedClassStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell>{student.rollNumber}</TableCell>
                                                <TableCell className="font-medium">{student.name}</TableCell>
                                                <TableCell>{student.contactNumber || 'N/A'}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" onClick={() => openEditModal(student)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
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
                        <DialogTitle>{editingStudent ? 'Edit Student Details' : 'Enroll New Student'}</DialogTitle>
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
                                            <SelectItem key={c.id} value={c.id}>{c.name}, {c.section} Section</SelectItem>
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
                                <Label htmlFor="caste">Caste</Label>
                                <Input id="caste" value={formData.caste} onChange={handleFormInputChange} />
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="community">Community</Label>
                                <Select value={formData.community} onValueChange={(value) => handleSelectChange('community', value)}>
                                    <SelectTrigger id="community">
                                        <SelectValue placeholder="Select Community" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {communityCategories.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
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
                        <Button onClick={handleSaveStudent}>{editingStudent ? 'Save Changes' : 'Enroll Student'}</Button>
                    </DialogFooter>
                 </DialogContent>
            </Dialog>
        </div>
    );
}
