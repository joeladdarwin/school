
"use client";

import { useState, useMemo } from 'react';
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
import { Badge } from '@/components/ui/badge';
import { mockTeacherClasses } from "@/lib/mock-data";
import type { Student } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type FeeStatus = 'Paid' | 'Due' | 'Overdue';
type StudentFee = Student & { feeStatus: FeeStatus, amount: number };

export default function CollectFeesPage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>(mockTeacherClasses[0]?.id);
    const { toast } = useToast();

    // In a real app, fee status would come from a database. Here we'll generate it.
    const studentFeeData: StudentFee[] = useMemo(() => {
        const selectedClass = mockTeacherClasses.find(c => c.id === selectedClassId);
        if (!selectedClass) return [];
        return selectedClass.students.map(student => {
            const statuses: FeeStatus[] = ['Paid', 'Due', 'Overdue'];
            const status = statuses[student.rollNumber % statuses.length];
            return {
                ...student,
                feeStatus: status,
                amount: 15000, // Mock fee amount
            };
        });
    }, [selectedClassId]);
    
    const handleMarkAsPaid = (studentName: string) => {
        toast({
            title: "Fee Status Updated",
            description: `${studentName}'s fee has been marked as paid.`,
        });
        // Here you would typically update the state and call a server action.
    };

    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Collect Fees</h1>
                <p className="mt-1 text-muted-foreground">
                    View fee status and record payments for students.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Student Fee Status</CardTitle>
                            <CardDescription>Select a class to view and manage student fees.</CardDescription>
                        </div>
                         <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                            <SelectTrigger className="w-full md:w-[300px]">
                                <SelectValue placeholder="Select a class" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockTeacherClasses.map(c => (
                                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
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
                                    <TableHead>Roll No.</TableHead>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {studentFeeData.map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell>{formatCurrency(student.amount)}</TableCell>
                                        <TableCell>
                                            <Badge className={cn({
                                                'bg-green-500 text-white': student.feeStatus === 'Paid',
                                                'bg-yellow-500 text-white': student.feeStatus === 'Due',
                                                'bg-red-500 text-white': student.feeStatus === 'Overdue',
                                            })}>{student.feeStatus}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {student.feeStatus !== 'Paid' && (
                                                <Button size="sm" onClick={() => handleMarkAsPaid(student.name)}>Mark as Paid</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
