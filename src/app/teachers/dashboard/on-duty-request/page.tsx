
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getClasses } from '@/lib/actions';
import type { OnDutyRequest, Student, TeacherClass } from '@/lib/types';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { PlusCircle, Trash2, UserPlus } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ClassAndSections = {
  [className: string]: {
    [section: string]: Student[];
  };
};

function OnDutyRequestClient() {
    const [requests, setRequests] = useState<OnDutyRequest[]>([]);
    const { toast } = useToast();
    const [teacherName, setTeacherName] = useState("Mr. Ramesh Kumar");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [teacherClasses, setTeacherClasses] = useState<TeacherClass[]>([]);

    useEffect(() => {
        getClasses().then(setTeacherClasses);
        // In a real app, you'd fetch existing on-duty requests
        // getOnDutyRequests().then(setRequests);
    }, []);


    // Form state
    const [reason, setReason] = useState('');
    const [requestDate, setRequestDate] = useState('');
    const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);

    // New student selection state
    const [currentClass, setCurrentClass] = useState<string>('');
    const [currentSection, setCurrentSection] = useState<string>('');
    const [currentStudentId, setCurrentStudentId] = useState<string>('');
    
    const classAndSectionsMap: ClassAndSections = useMemo(() => {
        const map: ClassAndSections = {};
        teacherClasses.forEach(cls => {
            const [className, ...sectionParts] = cls.name.replace('Std ', '').split(', ');
            const sectionName = sectionParts.join(', ').replace(' Section', '');
            
            if (!map[className]) {
                map[className] = {};
            }
            if (!map[className][sectionName]) {
                map[className][sectionName] = [];
            }
            map[className][sectionName].push(...cls.students);
        });
        return map;
    }, [teacherClasses]);

    const availableClasses = useMemo(() => Object.keys(classAndSectionsMap), [classAndSectionsMap]);
    const availableSections = useMemo(() => currentClass ? Object.keys(classAndSectionsMap[currentClass]) : [], [currentClass, classAndSectionsMap]);
    const availableStudents = useMemo(() => {
        if (!currentClass || !currentSection) return [];
        const allStudentsInSection = classAndSectionsMap[currentClass][currentSection];
        // Filter out students who are already selected
        return allStudentsInSection.filter(s => !selectedStudents.some(ss => ss.id === s.id));
    }, [currentClass, currentSection, classAndSectionsMap, selectedStudents]);


    const handleAddStudent = () => {
        if (!currentStudentId || selectedStudents.length >= 10) {
             if (selectedStudents.length >= 10) {
                 toast({ title: "Limit Reached", description: "You cannot add more than 10 students.", variant: "destructive" });
             }
            return;
        }
        const studentToAdd = classAndSectionsMap[currentClass][currentSection].find(s => s.id === currentStudentId);
        if (studentToAdd) {
            setSelectedStudents(prev => [...prev, studentToAdd]);
            // Reset selection
            setCurrentClass('');
            setCurrentSection('');
            setCurrentStudentId('');
        }
    };
    
     const handleRemoveStudent = (studentId: string) => {
        setSelectedStudents(prev => prev.filter(s => s.id !== studentId));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!reason || !requestDate || selectedStudents.length === 0) {
            toast({
                title: "Incomplete Form",
                description: "Please fill out all fields and select at least one student.",
                variant: "destructive",
            });
            return;
        }

        const newRequest: OnDutyRequest = {
            id: `odr-${Date.now()}`,
            teacherId: 'teacher-101', // Mocked
            teacherName: teacherName,
            reason,
            students: selectedStudents,
            status: 'Pending',
            date: new Date(requestDate).toISOString(),
        };

        setRequests(prev => [newRequest, ...prev]);

        toast({
          title: "Request Submitted!",
          description: `Your on-duty request for ${selectedStudents.length} student(s) has been sent for approval.`,
        });

        // Reset form and close modal
        setReason('');
        setRequestDate('');
        setSelectedStudents([]);
        setIsModalOpen(false);
    };

    const myRequests = useMemo(() => {
        return requests
            .filter(req => req.teacherName === teacherName)
            .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime());
    }, [requests, teacherName]);
    
    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">On-Duty Requests</h1>
                    <p className="mt-1 text-muted-foreground">
                        Request on-duty leave for students and track the approval status.
                    </p>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>My Request History</CardTitle>
                            <CardDescription>A list of all your submitted on-duty requests.</CardDescription>
                        </div>
                        <DialogTrigger asChild>
                             <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Create New Request
                            </Button>
                        </DialogTrigger>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[500px]">
                           <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Reason</TableHead>
                                        <TableHead>Students</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {myRequests.map((request) => (
                                        <TableRow key={request.id}>
                                            <TableCell>{format(parseISO(request.date), "dd MMM, yyyy")}</TableCell>
                                            <TableCell className="font-medium truncate max-w-xs">{request.reason}</TableCell>
                                            <TableCell>{request.students.length}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge
                                                    className={cn({
                                                        "bg-yellow-500 text-yellow-50": request.status === 'Pending',
                                                        "bg-green-500 text-green-50": request.status === 'Approved',
                                                        "bg-red-500 text-red-50": request.status === 'Rejected',
                                                    })}
                                                >
                                                    {request.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {myRequests.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
                                                You haven't made any on-duty requests yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create New On-Duty Request</DialogTitle>
                    <DialogDescription>
                       Select students and provide a reason for the request.
                    </DialogDescription>
                </DialogHeader>
                 <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4 pt-4">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <Label htmlFor="requestDate">Date</Label>
                                <Input id="requestDate" type="date" value={requestDate} onChange={(e) => setRequestDate(e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Reason for Request</Label>
                            <Textarea id="reason" rows={3} placeholder="e.g., For Science Exhibition practice" value={reason} onChange={(e) => setReason(e.target.value)} />
                        </div>
                       
                        <div className="space-y-2">
                            <Label>Add Students (up to 10)</Label>
                            {selectedStudents.length < 10 && (
                                 <div className="flex items-center gap-2 p-2 border rounded-md">
                                    <Select value={currentClass} onValueChange={c => { setCurrentClass(c); setCurrentSection(''); setCurrentStudentId(''); }}>
                                        <SelectTrigger><SelectValue placeholder="Class" /></SelectTrigger>
                                        <SelectContent>{availableClasses.map(c => <SelectItem key={c} value={c}>Std {c}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <Select value={currentSection} onValueChange={s => { setCurrentSection(s); setCurrentStudentId(''); }} disabled={!currentClass}>
                                        <SelectTrigger><SelectValue placeholder="Section" /></SelectTrigger>
                                        <SelectContent>{availableSections.map(s => <SelectItem key={s} value={s}>{s} Section</SelectItem>)}</SelectContent>
                                    </Select>
                                    <Select value={currentStudentId} onValueChange={setCurrentStudentId} disabled={!currentSection}>
                                        <SelectTrigger><SelectValue placeholder="Student" /></SelectTrigger>
                                        <SelectContent>{availableStudents.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button type="button" size="icon" variant="ghost" onClick={handleAddStudent} disabled={!currentStudentId}>
                                                    <UserPlus className="h-4 w-4" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent><p>Add Student</p></TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                 </div>
                            )}
                        </div>
                         {selectedStudents.length > 0 && (
                             <div className="space-y-2">
                                <Label>Selected Students ({selectedStudents.length}/10)</Label>
                                <div className="space-y-2 p-2 border rounded-md max-h-48 overflow-y-auto">
                                    {selectedStudents.map(student => (
                                        <div key={student.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-md">
                                            <p className="text-sm font-medium">{student.name} (Roll No: {student.rollNumber})</p>
                                            <Button type="button" size="icon" variant="ghost" className="h-6 w-6" onClick={() => handleRemoveStudent(student.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive"/>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                             </div>
                         )}

                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full">Submit Request</Button>
                    </CardFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default function OnDutyRequestPage() {
    return <OnDutyRequestClient />;
}
