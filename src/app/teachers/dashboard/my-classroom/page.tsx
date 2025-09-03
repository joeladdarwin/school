
"use client";

import { useState, useMemo, useEffect } from 'react';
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
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { ReportCard } from '@/components/teacher/report-card';
import type { Student, TeacherClass, ClassGrades } from '@/lib/types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Download, Printer } from 'lucide-react';
import { getClasses } from '@/lib/actions';


const exams = ["Quarterly Exam", "Half-Yearly Exam", "Final Exam"];
const allSubjects = ["English", "Tamil", "Maths", "Physics", "Chemistry", "Social", "Computer Sci"];
const mockGradeData: ClassGrades[] = [];

export default function ProgressReportsPage() {
    const [selectedClassId, setSelectedClassId] = useState<string>('');
    const [selectedExam, setSelectedExam] = useState<string>(exams[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [assignedClasses, setAssignedClasses] = useState<TeacherClass[]>([]);

    useEffect(() => {
        getClasses().then(setAssignedClasses);
    }, []);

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

    const handlePrintAllReports = () => {
        if (!selectedClass || !selectedExam) return;

        const doc = new jsPDF();

        studentReportsData.forEach((report, index) => {
            if (index > 0) {
                doc.addPage();
            }

            // Report Header
            doc.setFontSize(20);
            doc.setFont('helvetica', 'bold');
            doc.text('St. Lassalle', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
            doc.setFontSize(14);
            doc.setFont('helvetica', 'normal');
            doc.text('Academic Progress Report', doc.internal.pageSize.getWidth() / 2, 30, { align: 'center' });
            doc.setFontSize(12);
            doc.text(selectedExam, doc.internal.pageSize.getWidth() / 2, 38, { align: 'center' });
            
            // Student Info
            autoTable(doc, {
                body: [
                    [{content: 'Student Name:', styles: {fontStyle: 'bold'}}, report.student.name, {content: 'Class:', styles: {fontStyle: 'bold'}}, selectedClass.name],
                    [{content: 'Roll Number:', styles: {fontStyle: 'bold'}}, report.student.rollNumber.toString(), {content: 'Date:', styles: {fontStyle: 'bold'}}, new Date().toLocaleDateString()],
                ],
                startY: 45,
                theme: 'plain',
            });
            
            // Marks Table
            const marksHead = [['Subject', 'Marks Obtained (out of 100)']];
            const marksBody = report.results.map(r => [r.subject, r.marks ?? 'N/A']);
            autoTable(doc, {
                head: marksHead,
                body: marksBody,
                startY: (doc as any).lastAutoTable.finalY + 5,
                theme: 'grid'
            });

            // Summary Section
            const validResults = report.results.filter(r => r.marks !== null);
            const totalMarks = validResults.reduce((acc, curr) => acc + (curr.marks ?? 0), 0);
            const maxMarks = validResults.length * 100;
            const percentage = maxMarks > 0 ? ((totalMarks / maxMarks) * 100) : 0;

            let grade = 'N/A';
            let status = 'N/A';
             if (maxMarks > 0) {
                if (percentage >= 90) grade = 'A1';
                else if (percentage >= 80) grade = 'A2';
                else if (percentage >= 70) grade = 'B1';
                else if (percentage >= 60) grade = 'B2';
                else if (percentage >= 50) grade = 'C1';
                else if (percentage >= 40) grade = 'C2';
                else grade = 'D';
                status = percentage >= 40 ? 'Pass' : 'Fail';
            }
            
            const summaryBody = [
                ['Total Marks Obtained:', `${totalMarks} / ${maxMarks}`],
                ['Percentage:', `${percentage.toFixed(2)}%`],
                ['Grade:', grade],
                ['Status:', status],
            ];
            
             autoTable(doc, {
                body: summaryBody,
                startY: (doc as any).lastAutoTable.finalY + 10,
                theme: 'grid',
                styles: { fontStyle: 'bold' },
                columnStyles: { 1: { halign: 'right', fontStyle: 'normal' } }
            });
        });

        doc.save(`all_reports_${selectedClass.name.replace(/\s/g, '_')}_${selectedExam.replace(/\s/g, '_')}.pdf`);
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
                        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full sm:w-[250px]">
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
                                <SelectTrigger className="w-full sm:w-[200px]">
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
                            <Button onClick={handleExportPdf} variant="outline" className="w-full sm:w-auto">
                                <Download className="mr-2 h-4 w-4" />
                                Export as PDF
                            </Button>
                            <Button onClick={handlePrintAllReports} variant="outline" className="w-full sm:w-auto">
                                <Printer className="mr-2 h-4 w-4" />
                                Print All Reports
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
