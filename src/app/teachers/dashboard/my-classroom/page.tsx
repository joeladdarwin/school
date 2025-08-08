
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockTeacherClasses, mockGradeData, exams, allSubjects } from "@/lib/mock-data";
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
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { ReportCard } from '@/components/teacher/report-card';
import type { Student, ExamResult } from '@/lib/types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Download } from 'lucide-react';


export default function ProgressReportsPage() {
    const [selectedClassId, setSelectedClassId] = useState<string>(mockTeacherClasses[0].id);
    const [selectedExam, setSelectedExam] = useState<string>(exams[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // For this demo, we assume the logged-in teacher is the class teacher for these classes.
    const assignedClasses = mockTeacherClasses;

    const selectedClass = useMemo(() => {
        return assignedClasses.find(c => c.id === selectedClassId);
    }, [selectedClassId, assignedClasses]);

    const studentReportsData = useMemo(() => {
        if (!selectedClass) return [];

        return selectedClass.students.map(student => {
            const report: { student: Student; results: { subject: string; marks: number | null }[] } = {
                student,
                results: []
            };

            allSubjects.forEach(subject => {
                const classGrades = mockGradeData.find(c => c.classId === selectedClass.id && c.subject === subject);
                const examResults = classGrades?.results.find(r => r.examName === selectedExam);
                const studentGrade = examResults?.grades.find(g => g.studentId === student.id);
                
                report.results.push({
                    subject: subject,
                    marks: studentGrade?.marks ?? null
                });
            });
            return report;
        });

    }, [selectedClass, selectedExam]);
    
    const handleExportPdf = () => {
        if (!selectedClass || !selectedExam) return;

        const doc = new jsPDF();
        
        doc.setFontSize(18);
        doc.text(`Progress Report - ${selectedClass.name}`, 14, 22);
        doc.setFontSize(12);
        doc.text(`Exam: ${selectedExam}`, 14, 30);

        const tableColumn = ["Roll No.", "Student Name", ...allSubjects, "Total", "Percentage"];
        const tableRows: (string | number)[][] = [];

        studentReportsData.forEach(report => {
            const validResults = report.results.filter(r => r.marks !== null);
            const totalMarks = validResults.reduce((acc, curr) => acc + (curr.marks ?? 0), 0);
            const maxMarks = validResults.length * 100;
            const percentage = maxMarks > 0 ? ((totalMarks / maxMarks) * 100).toFixed(2) + "%" : "N/A";

            const row = [
                report.student.rollNumber,
                report.student.name,
                ...allSubjects.map(subject => {
                    const result = report.results.find(r => r.subject === subject);
                    return result?.marks ?? 'N/A';
                }),
                totalMarks,
                percentage
            ];
            tableRows.push(row);
        });

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 35,
        });
        
        doc.save(`progress_report_${selectedClass.name.replace(/\s/g, '_')}_${selectedExam.replace(/\s/g, '_')}.pdf`);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Progress Reports</h1>
                <p className="mt-1 text-muted-foreground">
                    Generate and view academic progress reports for your students.
                </p>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Generate Reports</CardTitle>
                            <CardDescription>
                                Select a class and an exam to view student progress reports.
                            </CardDescription>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[250px]">
                                    <SelectValue placeholder="Select a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {assignedClasses.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={selectedExam} onValueChange={setSelectedExam}>
                                <SelectTrigger className="w-full md:w-[200px]">
                                    <SelectValue placeholder="Select an exam" />
                                </SelectTrigger>
                                <SelectContent>
                                    {exams.map((exam) => (
                                        <SelectItem key={exam} value={exam}>
                                            {exam}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button onClick={handleExportPdf} variant="outline">
                                <Download className="mr-2 h-4 w-4" />
                                Export as PDF
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {selectedClass ? (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Roll No.</TableHead>
                                        <TableHead>Student Name</TableHead>
                                        {allSubjects.map(subject => (
                                            <TableHead key={subject} className="text-right">{subject}</TableHead>
                                        ))}
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {studentReportsData.map((report) => (
                                        <TableRow key={report.student.id}>
                                            <TableCell>{report.student.rollNumber}</TableCell>
                                            <TableCell className="font-medium">{report.student.name}</TableCell>
                                            {allSubjects.map(subject => {
                                                const result = report.results.find(r => r.subject === subject);
                                                return (
                                                    <TableCell key={subject} className="text-right">
                                                        {result?.marks ?? 'N/A'}
                                                    </TableCell>
                                                )
                                            })}
                                            <TableCell className="text-right">
                                               <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button variant="outline">View Report</Button>
                                                    </DialogTrigger>
                                                    <DialogContent className="max-w-4xl">
                                                       <ReportCard 
                                                            student={report.student}
                                                            className={selectedClass.name}
                                                            exam={selectedExam}
                                                            results={report.results}
                                                       />
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class to view reports.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
