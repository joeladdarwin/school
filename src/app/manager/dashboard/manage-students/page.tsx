
"use client";

import { useState, useMemo, useEffect, useActionState, useTransition } from 'react';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Edit } from 'lucide-react';
import { getClasses, addStudentAction, getStudentConfig } from "@/lib/actions";
import type { Student, TeacherClass, StudentConfig } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useFormStatus } from 'react-dom';
import { format } from 'date-fns';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const communityCategories = ["OC", "BC", "MBC", "SC", "ST"];

function SubmitButton({ isEditing }: { isEditing: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {isEditing ? (pending ? 'Saving...' : 'Save Changes') : (pending ? 'Enrolling...' : 'Enroll Student')}
        </Button>
    )
}


type ClassAndSectionsMap = { [key: string]: string[] };

export default function ManageStudentsPage() {
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    
    // Form state for student list
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    
    // State for the new/edit student popup form
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [addStudentState, addStudentFormAction] = useActionState(addStudentAction, { message: null, errors: {} });
    
    const [hasSibling, setHasSibling] = useState('no');
    
    // Controlled fields for generation
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');

    const [studentConfig, setStudentConfig] = useState<StudentConfig | null>(null);

    const fetchClasses = () => {
        startTransition(async () => {
            const [fetchedClasses, fetchedConfig] = await Promise.all([
                getClasses(),
                getStudentConfig(),
            ]);
            setClasses(fetchedClasses);
            setStudentConfig(fetchedConfig);
        });
    }

    useEffect(() => {
        fetchClasses();
    }, []);
    
     useEffect(() => {
        if (addStudentState.message) {
            if (addStudentState.errors && Object.keys(addStudentState.errors).length > 0) {
                toast({ title: 'Error', description: addStudentState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: addStudentState.message });
                setIsModalOpen(false);
                fetchClasses();
            }
        }
    }, [addStudentState, toast]);

    
    const selectedClassStudents = useMemo(() => {
        const selClass = classes.find(c => c.id === selectedClassId);
        return selClass ? selClass.students.sort((a, b) => a.rollNumber - b.rollNumber) : [];
    }, [selectedClassId, classes]);

    
    const openAddModal = () => {
        setEditingStudent(null);
        setHasSibling('no');
        setFirstName('');
        setLastName('');
        setLoginId('');
        setPassword('');
        setDateOfBirth('');
        setIsModalOpen(true);
    };

    const openEditModal = (student: Student) => {
        setEditingStudent(student);
        setHasSibling(student.hasSibling || 'no');
        setFirstName(student.firstName);
        setLastName(student.lastName);
        setLoginId(student.loginId || '');
        setPassword('');
        setDateOfBirth(student.dateOfBirth || '');
        setIsModalOpen(true);
    };
    
    const handleGenerateUserId = () => {
        if (!firstName || !lastName) {
            toast({ title: "Name required", description: "Please enter a first and last name to generate a User ID.", variant: "destructive"});
            return;
        }
        setLoginId(`${firstName.toLowerCase()}.${lastName.toLowerCase()}`);
    }

    const handleGeneratePassword = () => {
        if (!dateOfBirth) {
            toast({ title: "Date of birth required", description: "Please enter a date of birth to generate a password.", variant: "destructive" });
            return;
        }
        setPassword(format(new Date(dateOfBirth), 'ddMMyyyy'));
    }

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
                                                {selectedClassId ? (isPending ? 'Loading...' : 'No students in this class.') : 'Select a class to see students.'}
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
                    <form action={addStudentFormAction}>
                        {editingStudent && <input type="hidden" name="id" value={editingStudent.id} />}
                        <div className="py-4 space-y-4">
                            <Card className="border-none shadow-none">
                              <CardHeader className="px-1">
                                <CardTitle className="text-lg">Class Information</CardTitle>
                              </CardHeader>
                              <CardContent className="px-1 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="classId">Assign to Class</Label>
                                        <Select name="classId" defaultValue={editingStudent ? selectedClassId : undefined}>
                                            <SelectTrigger id="classId">
                                                <SelectValue placeholder="Select a class" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {classes.map(c => (
                                                    <SelectItem key={c.id} value={c.id}>{c.name}, {c.section} Section</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {addStudentState?.errors?.classId && <p className="text-sm text-destructive">{addStudentState.errors.classId.join(', ')}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="rollNumber">Assign Roll Number</Label>
                                        <Input id="rollNumber" name="rollNumber" type="number" placeholder="e.g., 45" defaultValue={editingStudent?.rollNumber} />
                                        {addStudentState?.errors?.rollNumber && <p className="text-sm text-destructive">{addStudentState.errors.rollNumber.join(', ')}</p>}
                                    </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="border-none shadow-none">
                              <CardHeader className="px-1">
                                <CardTitle className="text-lg">Student Details</CardTitle>
                              </CardHeader>
                              <CardContent className="px-1 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" name="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                        {addStudentState?.errors?.firstName && <p className="text-sm text-destructive">{addStudentState.errors.firstName.join(', ')}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="middleName">Middle Name</Label>
                                        <Input id="middleName" name="middleName" defaultValue={editingStudent?.middleName} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" name="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                        {addStudentState?.errors?.lastName && <p className="text-sm text-destructive">{addStudentState.errors.lastName.join(', ')}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                        <Input id="dateOfBirth" name="dateOfBirth" type="date" value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="bloodGroup">Blood Group</Label>
                                        <Select name="bloodGroup" defaultValue={editingStudent?.bloodGroup}>
                                            <SelectTrigger id="bloodGroup">
                                                <SelectValue placeholder="Select Blood Group" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {bloodGroups.map((group) => (
                                                    <SelectItem key={group} value={group}>{group}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                     <div className="space-y-2">
                                        <Label htmlFor="caste">Caste</Label>
                                        <Input id="caste" name="caste" defaultValue={editingStudent?.caste} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="community">Community</Label>
                                        <Select name="community" defaultValue={editingStudent?.community}>
                                            <SelectTrigger id="community">
                                                <SelectValue placeholder="Select Community" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {communityCategories.map((cat) => (
                                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                              </CardContent>
                            </Card>
                            
                            {studentConfig?.enabled && (
                                <Card className="border-none shadow-none">
                                  <CardHeader className="px-1">
                                    <CardTitle className="text-lg">Login Credentials</CardTitle>
                                    <CardDescription>An email will be sent to the parent with these details.</CardDescription>
                                  </CardHeader>
                                  <CardContent className="px-1 space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <Label htmlFor="loginId">User ID</Label>
                                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGenerateUserId}>Generate</Button>
                                            </div>
                                            <Input id="loginId" name="loginId" value={loginId} onChange={(e) => setLoginId(e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                             <div className="flex justify-between items-center">
                                                <Label htmlFor="password">Password</Label>
                                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGeneratePassword}>Generate</Button>
                                            </div>
                                            <Input id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                            <p className="text-xs text-muted-foreground">Clue: Date of birth (ddmmyyyy)</p>
                                        </div>
                                    </div>
                                  </CardContent>
                                </Card>
                            )}

                            <Card className="border-none shadow-none">
                              <CardHeader className="px-1">
                                <CardTitle className="text-lg">Parent/Guardian Details</CardTitle>
                              </CardHeader>
                              <CardContent className="px-1 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fatherGuardianName">Father's Name</Label>
                                        <Input id="fatherGuardianName" name="fatherGuardianName" defaultValue={editingStudent?.fatherGuardianName} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="motherName">Mother's Name</Label>
                                        <Input id="motherName" name="motherName" defaultValue={editingStudent?.motherName} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                                        <Input id="fatherOccupation" name="fatherOccupation" defaultValue={editingStudent?.fatherOccupation} />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                                        <Input id="motherOccupation" name="motherOccupation" defaultValue={editingStudent?.motherOccupation} />
                                    </div>
                                </div>
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fatherSalary">Father's Annual Salary</Label>
                                        <Input id="fatherSalary" name="fatherSalary" type="number" defaultValue={editingStudent?.fatherSalary} />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="motherSalary">Mother's Annual Salary</Label>
                                        <Input id="motherSalary" name="motherSalary" type="number" defaultValue={editingStudent?.motherSalary} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fatherEducationalQualification">Father's Qualification</Label>
                                        <Input id="fatherEducationalQualification" name="fatherEducationalQualification" defaultValue={editingStudent?.fatherEducationalQualification} />
                                    </div>
                                     <div className="space-y-2">
                                        <Label htmlFor="motherEducationalQualification">Mother's Qualification</Label>
                                        <Input id="motherEducationalQualification" name="motherEducationalQualification" defaultValue={editingStudent?.motherEducationalQualification} />
                                    </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-none shadow-none">
                              <CardHeader className="px-1">
                                <CardTitle className="text-lg">Contact & Address</CardTitle>
                              </CardHeader>
                              <CardContent className="px-1 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Textarea id="address" name="address" defaultValue={editingStudent?.address} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="contactName">Emergency Contact Name</Label>
                                        <Input id="contactName" name="contactName" defaultValue={editingStudent?.contactName} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="contactNumber">Emergency Contact Number</Label>
                                        <Input id="contactNumber" name="contactNumber" type="tel" defaultValue={editingStudent?.contactNumber} />
                                    </div>
                                </div>
                                <div className="space-y-2 mt-4">
                                    <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                    <Input id="alternateContactNumber" name="alternateContactNumber" type="tel" defaultValue={editingStudent?.alternateContactNumber} />
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-none shadow-none">
                              <CardHeader className="px-1">
                                <CardTitle className="text-lg">Sibling Information</CardTitle>
                              </CardHeader>
                              <CardContent className="px-1 space-y-4">
                                <div className="space-y-2">
                                    <Label>Any Siblings in Our School?</Label>
                                    <RadioGroup name="hasSibling" value={hasSibling} onValueChange={setHasSibling} className="flex gap-4">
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
                                {hasSibling === 'yes' && (
                                    <div className="p-4 bg-muted/50 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="space-y-2 md:col-span-3">
                                            <Label htmlFor="siblingName">Sibling's Name</Label>
                                            <Input id="siblingName" name="siblingName" defaultValue={editingStudent?.siblingName} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="siblingClass">Class</Label>
                                            <Select name="siblingClass" defaultValue={editingStudent?.siblingClass}>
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
                                            <Input id="siblingSection" name="siblingSection" defaultValue={editingStudent?.siblingSection}/>
                                        </div>
                                    </div>
                                )}
                              </CardContent>
                            </Card>
                        </div>
                        <DialogFooter>
                             <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <SubmitButton isEditing={!!editingStudent} />
                        </DialogFooter>
                    </form>
                 </DialogContent>
            </Dialog>
        </div>
    );
}
