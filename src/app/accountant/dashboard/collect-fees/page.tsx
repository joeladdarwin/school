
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import type { Student, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Receipt } from 'lucide-react';
import { format } from 'date-fns';
import { getSchoolName, getClasses } from '@/lib/actions';

type FeeStatus = 'Paid' | 'Due' | 'Overdue';
type StudentFee = Student & { feeStatus: FeeStatus, amount: number, lastPaidDate?: string };

export default function CollectFeesPage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const { toast } = useToast();
    const [schoolName, setSchoolName] = useState("St. Lassalle School");
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        getSchoolName().then(setSchoolName);
        startTransition(() => {
            getClasses().then(setClasses);
        });
    }, []);

    // In a real app, fee status would come from a database. Here we'll generate it.
    const [studentFeeData, setStudentFeeData] = useState<StudentFee[]>([]);

    useEffect(() => {
        if (!selectedClassId) {
            setStudentFeeData([]);
            return;
        }
        const selectedClass = classes.find(c => c.id === selectedClassId);
        if (!selectedClass) {
            setStudentFeeData([]);
            return;
        }
        setStudentFeeData(selectedClass.students.map((student, index) => {
            const statuses: FeeStatus[] = ['Paid', 'Due', 'Overdue'];
            const status = statuses[student.rollNumber % statuses.length];
            return {
                ...student,
                feeStatus: status,
                amount: 15000,
                lastPaidDate: status === 'Paid' ? format(new Date(2024, 5, 15 + index), 'yyyy-MM-dd') : undefined,
            };
        }));
    }, [selectedClassId, classes]);
    
    const handleMarkAsPaid = (studentId: string) => {
        setStudentFeeData(prevData => 
            prevData.map(student => 
                student.id === studentId 
                ? { ...student, feeStatus: 'Paid', lastPaidDate: format(new Date(), 'yyyy-MM-dd') } 
                : student
            )
        );

        const student = studentFeeData.find(s => s.id === studentId);
        toast({
            title: "Fee Status Updated",
            description: `${student?.name}'s fee has been marked as paid.`,
        });
    };
    
    const handleGenerateReceipt = (student: StudentFee) => {
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text(schoolName, 105, 20, { align: 'center' });
        doc.setFontSize(16);
        doc.setFont('helvetica', 'normal');
        doc.text("Fee Receipt", 105, 30, { align: 'center' });

        doc.setLineWidth(0.5);
        doc.line(14, 35, 196, 35);

        doc.setFontSize(12);
        const selectedClass = classes.find(c => c.id === selectedClassId);
        const receiptInfo = [
            ['Receipt No:', `RCPT-${student.id.slice(-4)}${new Date().getFullYear()}`],
            ['Date:', student.lastPaidDate ? format(new Date(student.lastPaidDate), 'PPP') : 'N/A'],
            ['Student Name:', student.name],
            ['Roll No:', String(student.rollNumber)],
            ['Class:', selectedClass?.name || 'N/A'],
        ];

        autoTable(doc, {
            body: receiptInfo,
            startY: 40,
            theme: 'plain',
            styles: { fontSize: 12 },
            columnStyles: { 0: { fontStyle: 'bold' } }
        });
        
        const lastTableY = (doc as any).lastAutoTable.finalY;

        autoTable(doc, {
            startY: lastTableY + 10,
            head: [['Description', 'Amount']],
            body: [['Tuition Fee - Academic Year 2024-25', formatCurrency(student.amount)]],
            foot: [['Total Paid', formatCurrency(student.amount)]],
            theme: 'striped',
            headStyles: { fillColor: [35, 40, 45] },
            footStyles: { fontStyle: 'bold', fillColor: [230, 230, 230], textColor: 0 },
        });

        doc.setFontSize(10);
        doc.text("This is a computer-generated receipt and does not require a signature.", 14, (doc as any).lastAutoTable.finalY + 20);

        doc.save(`receipt_${student.name.replace(/\s/g, '_')}.pdf`);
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
                                {classes.map(c => (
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
                                {isPending ? (
                                    <TableRow><TableCell colSpan={5} className="text-center h-24">Loading...</TableCell></TableRow>
                                ) : studentFeeData.length > 0 ? studentFeeData.map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell>{student.rollNumber}</TableCell>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell>{formatCurrency(student.amount)}</TableCell>
                                        <TableCell>
                                            <Badge className={cn({
                                                'bg-green-500 hover:bg-green-600 text-white': student.feeStatus === 'Paid',
                                                'bg-yellow-500 hover:bg-yellow-600 text-white': student.feeStatus === 'Due',
                                                'bg-red-500 hover:bg-red-600 text-white': student.feeStatus === 'Overdue',
                                            })}>{student.feeStatus}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            {student.feeStatus !== 'Paid' ? (
                                                <Button size="sm" onClick={() => handleMarkAsPaid(student.id)}>Mark as Paid</Button>
                                            ) : (
                                                 <Button size="sm" variant="outline" onClick={() => handleGenerateReceipt(student)}>
                                                    <Receipt className="mr-2 h-4 w-4" />
                                                    Generate Receipt
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow><TableCell colSpan={5} className="text-center h-24">No students found for this class.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
