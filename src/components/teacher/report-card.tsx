
"use client";

import React, { useMemo, useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { Logo } from '@/components/logo';
import type { Student } from '@/lib/types';
import { getSchoolName } from '@/lib/actions';


interface ReportCardProps {
    student: Student;
    className: string;
    exam: string;
    results: { subject: string; marks: number | null }[];
}

export function ReportCard({ student, className, exam, results }: ReportCardProps) {
    const [schoolName, setSchoolName] = useState("St. Lassalle");

    useEffect(() => {
        getSchoolName().then(setSchoolName);
    }, []);

    const { totalMarks, percentage, grade, status } = useMemo(() => {
        const validResults = results.filter(r => r.marks !== null);
        if (validResults.length === 0) {
            return { totalMarks: 0, percentage: 0, grade: 'N/A', status: 'N/A' };
        }

        const totalMarks = validResults.reduce((acc, curr) => acc + (curr.marks ?? 0), 0);
        const maxMarks = validResults.length * 100;
        const percentage = (totalMarks / maxMarks) * 100;
        
        let grade = '';
        let status = 'Pass';
        if (percentage >= 90) grade = 'A1';
        else if (percentage >= 80) grade = 'A2';
        else if (percentage >= 70) grade = 'B1';
        else if (percentage >= 60) grade = 'B2';
        else if (percentage >= 50) grade = 'C1';
        else if (percentage >= 40) grade = 'C2';
        else {
            grade = 'D';
            status = 'Fail';
        }

        return { totalMarks, percentage, grade, status };
    }, [results]);

    const handlePrint = () => {
        const printContent = document.getElementById(`report-card-${student.id}`);
        if (printContent) {
            const originalContents = document.body.innerHTML;
            const printContents = printContent.innerHTML;
            document.body.innerHTML = printContents;
            window.print();
            document.body.innerHTML = originalContents;
            window.location.reload();
        }
    };

    return (
        <div>
            <div id={`report-card-${student.id}`} className="print-container p-8">
                 <Card className="w-full max-w-3xl mx-auto shadow-none border-none">
                    <CardHeader className="text-center space-y-4">
                        <div className="flex justify-center">
                            <Logo />
                        </div>
                        <CardTitle className="text-2xl">Academic Progress Report</CardTitle>
                        <CardDescription>{exam}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 mb-8 text-sm border-y py-4">
                            <div><strong>Student Name:</strong> {student.name}</div>
                            <div><strong>Class:</strong> {className}</div>
                            <div><strong>Roll Number:</strong> {student.rollNumber}</div>
                            <div><strong>Date:</strong> {new Date().toLocaleDateString()}</div>
                        </div>

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead className="text-right">Marks Obtained (out of 100)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {results.map((result, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-medium">{result.subject}</TableCell>
                                        <TableCell className="text-right">{result.marks ?? 'N/A'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        
                        <div className="grid grid-cols-2 gap-4 mt-8 text-md border-t pt-4 font-semibold">
                            <div>Total Marks Obtained:</div>
                            <div className="text-right">{totalMarks} / {results.filter(r => r.marks !== null).length * 100}</div>
                            
                            <div>Percentage:</div>
                            <div className="text-right">{percentage.toFixed(2)}%</div>
                            
                            <div>Grade:</div>
                            <div className="text-right">{grade}</div>
                            
                            <div>Status:</div>
                            <div className="text-right">{status}</div>
                        </div>

                        <div className="mt-12 text-xs text-muted-foreground">
                            <p><strong>Note:</strong> This is a computer-generated report and does not require a signature.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <div className="flex justify-end mt-4">
                <Button onClick={handlePrint}><Printer className="mr-2 h-4 w-4" /> Print Report</Button>
            </div>
        </div>
    );
}
