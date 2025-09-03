
"use client";

import { useState, useMemo, useEffect, useTransition } from 'react';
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
import { Badge } from '@/components/ui/badge';
import type { Student, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getClasses } from '@/lib/actions';

type FeeStatus = 'Paid' | 'Due' | 'Overdue';
type StudentFee = Student & { feeStatus: FeeStatus, amount: number, className: string };

export default function FeeDefaultersPage() {
    const { toast } = useToast();
    const [filterClass, setFilterClass] = useState<string>('All');
    const [allStudentFeeData, setAllStudentFeeData] = useState<StudentFee[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(async () => {
            const classes = await getClasses();
            const feeData = classes.flatMap(c => 
                c.students.map(student => {
                    const statuses: FeeStatus[] = ['Paid', 'Due', 'Overdue'];
                    const status = statuses[student.rollNumber % statuses.length];
                    return {
                        ...student,
                        feeStatus: status,
                        amount: 15000, // Mock fee amount
                        className: c.name,
                    };
                })
            );
            setAllStudentFeeData(feeData);
        });
    }, []);

    const defaulters = useMemo(() => {
        let filtered = allStudentFeeData.filter(s => s.feeStatus === 'Overdue');
        if (filterClass !== 'All') {
            filtered = filtered.filter(s => s.className === filterClass);
        }
        return filtered.sort((a, b) => a.className.localeCompare(b.className) || a.rollNumber - b.rollNumber);
    }, [allStudentFeeData, filterClass]);

    const handleSendReminder = (studentName: string) => {
        toast({
            title: "Reminder Sent (Simulation)",
            description: `A fee reminder email has been sent for ${studentName}.`,
        });
    };

    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

    const uniqueClasses = ['All', ...new Set(allStudentFeeData.map(s => s.className))];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Fee Defaulters</h1>
                <p className="mt-1 text-muted-foreground">
                    A list of all students with overdue fee payments.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                     <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Overdue Fee Payments</CardTitle>
                            <CardDescription>Filter by class to see specific defaulters.</CardDescription>
                        </div>
                        <Select value={filterClass} onValueChange={setFilterClass}>
                            <SelectTrigger className="w-full md:w-[300px]">
                                <SelectValue placeholder="Filter by class" />
                            </SelectTrigger>
                            <SelectContent>
                                {uniqueClasses.map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                     <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Class</TableHead>
                                    <TableHead>Roll No.</TableHead>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Amount Due</TableHead>
                                    <TableHead>Parent Contact</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isPending ? (
                                    <TableRow><TableCell colSpan={6} className="h-24 text-center">Loading...</TableCell></TableRow>
                                ) : defaulters.map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell>{student.className}</TableCell>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell className="font-semibold text-destructive">{formatCurrency(student.amount)}</TableCell>
                                        <TableCell>{student.contactNumber}</TableCell>
                                        <TableCell className="text-right">
                                            <Button size="sm" variant="outline" onClick={() => handleSendReminder(student.name)}>
                                                <Mail className="mr-2 h-4 w-4"/>
                                                Send Reminder
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && defaulters.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={6} className="h-24 text-center">
                                            No overdue payments found for the selected filter.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
