
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { mockOnDutyRequests, mockTeacherClasses } from '@/lib/mock-data';
import type { OnDutyRequest, Student } from '@/lib/types';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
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
import { Checkbox } from '@/components/ui/checkbox';


export default function OnDutyRequestPage() {
    const [requests, setRequests] = useState<OnDutyRequest[]>(mockOnDutyRequests);
    const { toast } = useToast();
    const [teacherName, setTeacherName] = useState("Mr. Ramesh Kumar"); // Mocked for now

    // Form state
    const [reason, setReason] = useState('');
    const [requestDate, setRequestDate] = useState('');
    const [selectedClassId, setSelectedClassId] = useState<string>(mockTeacherClasses[0].id);
    const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);

    const selectedClass = useMemo(() => mockTeacherClasses.find(c => c.id === selectedClassId), [selectedClassId]);

    const handleStudentSelection = (student: Student, isChecked: boolean) => {
        setSelectedStudents(prev => {
            const isAlreadySelected = prev.some(s => s.id === student.id);
            if (isChecked && !isAlreadySelected) {
                if (prev.length < 10) {
                    return [...prev, student];
                } else {
                    toast({
                        title: "Selection Limit Reached",
                        description: "You can select a maximum of 10 students.",
                        variant: "destructive",
                    });
                    return prev;
                }
            } else if (!isChecked && isAlreadySelected) {
                return prev.filter(s => s.id !== student.id);
            }
            return prev;
        });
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

        // Reset form
        setReason('');
        setRequestDate('');
        setSelectedStudents([]);
    };

    const myRequests = useMemo(() => {
        return requests
            .filter(req => req.teacherName === teacherName)
            .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime());
    }, [requests, teacherName]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">On-Duty Requests</h1>
                <p className="mt-1 text-muted-foreground">
                    Request on-duty leave for students and track the approval status.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Request</CardTitle>
                        <CardDescription>
                            Select the class, students, and provide a reason for the on-duty request.
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                               <div className="space-y-2">
                                    <Label htmlFor="requestDate">Date</Label>
                                    <Input id="requestDate" type="date" value={requestDate} onChange={(e) => setRequestDate(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="class">Class</Label>
                                     <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                        <SelectTrigger id="class">
                                            <SelectValue placeholder="Select a class" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {mockTeacherClasses.map((c) => (
                                                <SelectItem key={c.id} value={c.id}>
                                                    {c.name} - {c.subject}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reason">Reason for Request</Label>
                                <Textarea id="reason" rows={3} placeholder="e.g., For Science Exhibition practice" value={reason} onChange={(e) => setReason(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Select Students (Max 10)</Label>
                                <Card className="max-h-60 overflow-y-auto">
                                    <CardContent className="p-2">
                                        {selectedClass?.students.map(student => (
                                            <div key={student.id} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded-md">
                                                <Checkbox 
                                                    id={`student-${student.id}`} 
                                                    onCheckedChange={(checked) => handleStudentSelection(student, !!checked)}
                                                    checked={selectedStudents.some(s => s.id === student.id)}
                                                    disabled={!selectedStudents.some(s => s.id === student.id) && selectedStudents.length >= 10}
                                                />
                                                <Label htmlFor={`student-${student.id}`} className="font-normal flex-grow cursor-pointer">
                                                    {student.name} (Roll No: {student.rollNumber})
                                                </Label>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                                <p className="text-xs text-muted-foreground">{selectedStudents.length} / 10 students selected</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full">Submit Request</Button>
                        </CardFooter>
                    </form>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>My Request History</CardTitle>
                        <CardDescription>A list of all your submitted on-duty requests.</CardDescription>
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
        </div>
    );
}
