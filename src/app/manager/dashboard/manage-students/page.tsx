
"use client";

import { useState, useMemo, useEffect, useActionState, useTransition, useRef, ChangeEvent } from 'react';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Edit, Download, FileSpreadsheet } from 'lucide-react';
import { getClasses, addStudentAction, getStudentConfig, addSingleStaffMemberFromBulkAction } from "@/lib/actions";
import type { Student, TeacherClass, StudentConfig, BulkStaffUploadData } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useFormStatus } from 'react-dom';
import { format } from 'date-fns';
import Papa from 'papaparse';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';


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

const studentFields: { key: keyof Student; label: string }[] = [
    { key: 'rollNumber', label: 'Roll Number' },
    { key: 'name', label: 'Full Name' },
    { key: 'dateOfBirth', label: 'Date of Birth' },
    { key: 'contactNumber', label: 'Contact Number' },
    { key: 'fatherGuardianName', label: "Father's Name" },
    { key: 'motherName', label: "Mother's Name" },
    { key: 'address', label: 'Address' },
];


function BulkUploadDialog({ open, onOpenChange, onUploadSuccess, selectedClass }: { open: boolean, onOpenChange: (open: boolean) => void, onUploadSuccess: () => void, selectedClass: TeacherClass | undefined }) {
    const { toast } = useToast();
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Waiting for file...");
    const [file, setFile] = useState<File | null>(null);

    const handleDownloadTemplate = () => {
        const headers = [
            "firstName", "middleName", "lastName", "dateOfBirth", "bloodGroup", 
            "caste", "community", "fatherGuardianName", "motherName", "fatherOccupation",
            "motherOccupation", "fatherSalary", "motherSalary", "fatherEducationalQualification",
            "motherEducationalQualification", "address", "contactName", "contactNumber",
            "alternateContactNumber", "hasSibling", "siblingName", "siblingClass", "siblingSection"
        ];
        
        const csv = Papa.unparse([headers]);

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "student_upload_template.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatusText(`File "${selectedFile.name}" selected. Ready to upload.`);
        }
    };
    
    const handleUpload = async () => {
        if (!file || !selectedClass) {
            toast({ title: "No file or class selected", description: "Please select a class and a CSV file to upload.", variant: "destructive" });
            return;
        }

        setIsProcessing(true);
        
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                const parsedData = results.data as any[];

                if (parsedData.length === 0) {
                    toast({ title: "Empty File", description: "The selected CSV file is empty or invalid.", variant: "destructive" });
                    resetDialog();
                    return;
                }

                setStatusText(`Parsed ${parsedData.length} records. Now creating students...`);
                let errorsCount = 0;

                for (let i = 0; i < parsedData.length; i++) {
                    const record = parsedData[i];
                    setStatusText(`Processing record ${i + 1} of ${parsedData.length}...`);
                    try {
                        const formData = new FormData();
                        Object.entries(record).forEach(([key, value]) => formData.append(key, String(value)));
                        formData.append('classId', selectedClass.id);
                        
                        const result = await addStudentAction(null, formData);

                        if (result.errors) {
                            errorsCount++;
                            console.error(`Failed to process record ${i + 1}:`, result.message);
                        }
                    } catch (e) {
                        errorsCount++;
                        console.error(`Error processing record ${i + 1}:`, e);
                    }
                    setProgress(((i + 1) / parsedData.length) * 100);
                }

                const successCount = parsedData.length - errorsCount;
                setStatusText(`Processing complete. ${successCount} successful, ${errorsCount} failed.`);
                toast({
                    title: "Bulk Upload Complete",
                    description: `${successCount} students created successfully. ${errorsCount > 0 ? `${errorsCount} records failed.` : ''}`,
                });
                
                onUploadSuccess();
                setTimeout(() => resetDialog(), 2000);
            },
        });
    };
    
    const resetDialog = () => {
        onOpenChange(false);
        setFile(null);
        setProgress(0);
        setStatusText("Waiting for file...");
        setIsProcessing(false);
    };

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { if (!isProcessing) onOpenChange(isOpen); }}>
            <DialogContent onInteractOutside={(e) => { if (isProcessing) e.preventDefault(); }}>
                <DialogHeader>
                    <DialogTitle>Bulk Student Upload for {selectedClass?.name}</DialogTitle>
                    <DialogDescription>
                        Add multiple students to the selected class by uploading a CSV file.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-6">
                    <div className="space-y-2">
                        <Label>Step 1: Download Template</Label>
                        <p className="text-sm text-muted-foreground">
                            Download the CSV template and fill it with student details.
                        </p>
                        <Button variant="outline" onClick={handleDownloadTemplate}>
                            <Download className="mr-2 h-4 w-4" /> Download CSV Template
                        </Button>
                         <div className="text-xs text-muted-foreground p-2 bg-muted rounded-md space-y-1">
                           <p><strong>Date format:</strong> YYYY-MM-DD (e.g., 2010-05-15).</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Step 2: Select CSV File</Label>
                        <Input type="file" accept=".csv" onChange={handleFileSelect} disabled={isProcessing} />
                    </div>

                    {isProcessing && (
                        <div className="space-y-2 pt-4">
                            <Progress value={progress} />
                            <p className="text-center text-sm text-muted-foreground">
                                {statusText}
                            </p>
                        </div>
                    )}
                </div>
                 <DialogFooter>
                    <Button variant="outline" onClick={resetDialog} disabled={isProcessing}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={!file || isProcessing}>
                        {isProcessing ? 'Processing...' : 'Upload & Create Students'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function ManageStudentsPage() {
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    
    // Form state for student list
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [searchTerm, setSearchTerm] = useState('');
    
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

    // Export and Bulk Upload states
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [selectedFields, setSelectedFields] = useState<Set<keyof Student>>(
        new Set(['rollNumber', 'name', 'contactNumber', 'fatherGuardianName'])
    );
    const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);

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

    
    const selectedClass = useMemo(() => classes.find(c => c.id === selectedClassId), [selectedClassId, classes]);

    const filteredStudents = useMemo(() => {
        if (!selectedClass) return [];
        return selectedClass.students
            .filter(student => student.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .sort((a, b) => a.rollNumber - b.rollNumber);
    }, [selectedClass, searchTerm]);

    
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

    const { siblingClasses } = useMemo(() => {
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
        return {
            siblingClasses: Object.keys(classMap).sort((a,b) => (parseInt(a.replace(/\D/g, '')) || 0) - (parseInt(b.replace(/\D/g, '')) || 0)),
        };
    }, [classes]);

     const handleFieldToggle = (fieldKey: keyof Student) => {
        setSelectedFields(prev => {
            const newSet = new Set(prev);
            if (newSet.has(fieldKey)) {
                newSet.delete(fieldKey);
            } else {
                newSet.add(fieldKey);
            }
            return newSet;
        });
    };

    const handleDownloadCsv = () => {
        const headers = Array.from(selectedFields).map(key => studentFields.find(f => f.key === key)?.label || key);
        const data = filteredStudents.map(student => {
            const row: Record<string, any> = {};
            selectedFields.forEach(key => {
                row[studentFields.find(f => f.key === key)?.label || key] = student[key];
            });
            return row;
        });

        const csv = Papa.unparse({
            fields: headers,
            data: data.map(row => headers.map(header => row[header]))
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `students_${selectedClass?.name.replace(' ', '_')}_${selectedClass?.section}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExportModalOpen(false);
    };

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
                    <CardHeader className="flex flex-row justify-between items-start">
                        <div>
                            <CardTitle>Student List</CardTitle>
                            <CardDescription>Select a class to see the list of enrolled students.</CardDescription>
                            <div className="mt-4">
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
                        </div>
                        <div className="flex flex-col gap-2">
                             <Button onClick={openAddModal}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add New Student
                            </Button>
                        </div>
                    </CardHeader>
                    {selectedClassId && (
                        <CardContent>
                             <div className="flex flex-col md:flex-row items-center gap-2 mb-4">
                                <Input
                                    placeholder="Search students in this class..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full md:w-80"
                                />
                                <Button variant="outline" onClick={() => setIsExportModalOpen(true)} className="w-full md:w-auto">
                                    <Download className="mr-2 h-4 w-4"/>
                                    Export
                                </Button>
                                <Button variant="outline" onClick={() => setIsBulkUploadModalOpen(true)} className="w-full md:w-auto">
                                    <FileSpreadsheet className="mr-2 h-4 w-4"/>
                                    Bulk Upload
                                </Button>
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
                                        {filteredStudents.length > 0 ? (
                                            filteredStudents.map((student) => (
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
                                                    {isPending ? 'Loading...' : 'No students found in this class.'}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    )}
                </Card>

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingStudent ? 'Edit Student Details' : 'Enroll New Student'}</DialogTitle>
                    </DialogHeader>
                    <form action={addStudentFormAction}>
                        {editingStudent && <input type="hidden" name="id" value={editingStudent.id} />}
                        <div className="py-4 space-y-4">
                            <div className="border-b pb-4">
                                <h3 className="text-lg font-medium mb-2">Class Information</h3>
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
                            </div>
                            
                            <div className="border-b pb-4">
                                <h3 className="text-lg font-medium mb-2">Student Details</h3>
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
                            </div>
                            
                             {studentConfig?.enabled && (
                                <div className="border-b pb-4">
                                    <h3 className="text-lg font-medium mb-2">Login Credentials</h3>
                                    <p className="text-sm text-muted-foreground mb-4">An email will be sent to the parent with these details.</p>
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
                                </div>
                            )}
                            
                            <div className="border-b pb-4">
                                <h3 className="text-lg font-medium mb-2">Parent/Guardian Details</h3>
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
                            </div>

                             <div className="border-b pb-4">
                                <h3 className="text-lg font-medium mb-2">Contact & Address</h3>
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
                            </div>
                           
                            <div className="space-y-2 pt-4">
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

            <Dialog open={isExportModalOpen} onOpenChange={setIsExportModalOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Export Student Data</DialogTitle>
                        <DialogDescription>
                            Select the fields you want to include in the CSV export for the {filteredStudents.length} currently visible students.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 grid grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-4">
                        {studentFields.map(field => (
                            <div key={field.key} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`field-${field.key}`}
                                    checked={selectedFields.has(field.key)}
                                    onCheckedChange={() => handleFieldToggle(field.key)}
                                />
                                <Label htmlFor={`field-${field.key}`} className="font-normal cursor-pointer">
                                    {field.label}
                                </Label>
                            </div>
                        ))}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsExportModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleDownloadCsv} disabled={selectedFields.size === 0}>
                            <Download className="mr-2 h-4 w-4"/>
                            Download CSV
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <BulkUploadDialog 
                open={isBulkUploadModalOpen}
                onOpenChange={setIsBulkUploadModalOpen}
                onUploadSuccess={fetchClasses}
                selectedClass={selectedClass}
            />
        </div>
    );
}

