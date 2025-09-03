
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend, Tooltip } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import type { TeacherClass, ClassGrades } from '@/lib/types';


const mockTeacherClasses: TeacherClass[] = [
    { id: 'class-1', name: 'Std 10, A Section', subject: 'Maths', students: Array.from({ length: 25 }, (_, i) => ({ id: `s10a-${i+1}`, name: `Student ${i+1}`, rollNumber: i + 1, firstName: `Student`, lastName: `${i+1}` })) },
    { id: 'class-2', name: 'Std 10, B Section', subject: 'Science', students: Array.from({ length: 25 }, (_, i) => ({ id: `s10b-${i+1}`, name: `Student ${i+1}`, rollNumber: i + 1, firstName: `Student`, lastName: `${i+1}` })) },
    { id: 'class-3', name: 'Std 9, A Section', subject: 'English', students: Array.from({ length: 30 }, (_, i) => ({ id: `s9a-${i+1}`, name: `Student ${i+1}`, rollNumber: i + 1, firstName: `Student`, lastName: `${i+1}` })) },
];

const exams = ["Quarterly Exam", "Half-Yearly Exam", "Final Exam"];
const allSubjects = ["English", "Tamil", "Maths", "Physics", "Chemistry", "Social", "Computer Sci"];

const mockGradeData: ClassGrades[] = mockTeacherClasses.map(c => ({
    classId: c.id,
    subject: c.subject || allSubjects[Math.floor(Math.random() * allSubjects.length)],
    results: exams.map(exam => ({
        examName: exam,
        grades: c.students.map(s => ({
            studentId: s.id,
            marks: Math.floor(Math.random() * 61) + 40 // Marks between 40 and 100
        }))
    }))
}));


export default function PerformancePage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>(mockTeacherClasses[0]?.id);
    const [selectedSubject, setSelectedSubject] = useState<string | undefined>(allSubjects[0]);
    const [selectedExam, setSelectedExam] = useState<string | undefined>(exams[0]);
    const [selectedComparisonExam, setSelectedComparisonExam] = useState<string | undefined>();

    const availableClasses = useMemo(() => [...new Set(mockTeacherClasses.map(c => c.name))].sort(), []);
    
    // Find a class object that matches the name to get the student list
    const selectedClass = useMemo(() => {
        if (!selectedClassId) return null;
        return mockTeacherClasses.find(c => c.id === selectedClassId) || null;
    }, [selectedClassId]);

    const availableComparisonExams = useMemo(() => exams.filter(exam => exam !== selectedExam), [selectedExam]);

    const performanceData = useMemo(() => {
        if (!selectedClass || !selectedSubject || !selectedExam) return { chartData: [], tableData: [] };

        const classGrades = mockGradeData.find(c => c.classId === selectedClass.id && c.subject === selectedSubject);
        const exam1Results = classGrades?.results.find(r => r.examName === selectedExam);
        const exam2Results = selectedComparisonExam ? classGrades?.results.find(r => r.examName === selectedComparisonExam) : undefined;
        
        if (!exam1Results) return { chartData: [], tableData: [] };
        
        const gradeRanges = [
            { name: "0-40", exam1: 0, exam2: 0 },
            { name: "41-60", exam1: 0, exam2: 0 },
            { name: "61-80", exam1: 0, exam2: 0 },
            { name: "81-90", exam1: 0, exam2: 0 },
            { name: "91-100", exam1: 0, exam2: 0 },
        ];
        
        const getRangeIndex = (marks: number) => {
            if (marks <= 40) return 0;
            if (marks <= 60) return 1;
            if (marks <= 80) return 2;
            if (marks <= 90) return 3;
            return 4;
        };

        const tableData = selectedClass.students.map(student => {
            const grade1 = exam1Results.grades.find(g => g.studentId === student.id);
            const marks1 = grade1?.marks ?? null;
            if (marks1 !== null) {
                gradeRanges[getRangeIndex(marks1)].exam1++;
            }

            let marks2 = null;
            if (exam2Results) {
                const grade2 = exam2Results.grades.find(g => g.studentId === student.id);
                marks2 = grade2?.marks ?? null;
                 if (marks2 !== null) {
                    gradeRanges[getRangeIndex(marks2)].exam2++;
                }
            }
            
            return {
                ...student,
                marks1: marks1,
                marks2: marks2,
            };
        });

        return { chartData: gradeRanges, tableData: tableData.sort((a,b) => a.rollNumber - b.rollNumber) };

    }, [selectedClass, selectedSubject, selectedExam, selectedComparisonExam]);
    
    const chartConfig = {
      exam1: {
        label: selectedExam,
        color: "hsl(var(--primary))",
      },
      exam2: {
        label: selectedComparisonExam || "Comparison",
        color: "hsl(var(--chart-2))",
      },
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Performance Analytics</h1>
                <p className="mt-1 text-muted-foreground">
                    Analyze and compare student performance across different classes, subjects and exams.
                </p>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Performance Overview</CardTitle>
                            <CardDescription>
                                Select a class, subject and exams to view and compare analytics.
                            </CardDescription>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[250px]">
                                    <SelectValue placeholder="Select a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {mockTeacherClasses.map((c) => ( // Using teacher classes for now as it contains student lists
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                                <SelectTrigger className="w-full md:w-[200px]">
                                    <SelectValue placeholder="Select a subject" />
                                </SelectTrigger>
                                <SelectContent>
                                    {allSubjects.map((subject) => (
                                        <SelectItem key={subject} value={subject}>
                                            {subject}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={selectedExam} onValueChange={(value) => { setSelectedExam(value); setSelectedComparisonExam(undefined); }}>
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
                            <Select value={selectedComparisonExam} onValueChange={setSelectedComparisonExam}>
                                <SelectTrigger className="w-full md:w-[200px]">
                                    <SelectValue placeholder="Compare with..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={undefined}>None</SelectItem>
                                    {availableComparisonExams.map((exam) => (
                                        <SelectItem key={exam} value={exam}>
                                            {exam}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-8">
                    {selectedClass && selectedExam && selectedSubject ? (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Grade Distribution</CardTitle>
                                    <CardDescription>
                                        Number of students in each mark range for the selected exam(s).
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                                      <BarChart accessibilityLayer data={performanceData.chartData}>
                                        <CartesianGrid vertical={false} />
                                        <XAxis
                                          dataKey="name"
                                          tickLine={false}
                                          tickMargin={10}
                                          axisLine={false}
                                        />
                                        <YAxis />
                                        <ChartTooltip
                                          cursor={false}
                                          content={<ChartTooltipContent />}
                                        />
                                        <ChartLegend content={<ChartLegendContent />} />
                                        <Bar dataKey="exam1" fill="var(--color-exam1)" radius={4} />
                                        {selectedComparisonExam && <Bar dataKey="exam2" fill="var(--color-exam2)" radius={4} />}
                                      </BarChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>
                            
                             <Card>
                                <CardHeader>
                                    <CardTitle>Individual Scores</CardTitle>
                                    <CardDescription>
                                        Detailed list of student marks for the selected exam(s).
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Roll No.</TableHead>
                                                    <TableHead>Student Name</TableHead>
                                                    <TableHead className="text-right">{selectedExam}</TableHead>
                                                    {selectedComparisonExam && <TableHead className="text-right">{selectedComparisonExam}</TableHead>}
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {performanceData.tableData.map((student) => (
                                                    <TableRow key={student.id}>
                                                        <TableCell>{student.rollNumber}</TableCell>
                                                        <TableCell className="font-medium">{student.name}</TableCell>
                                                        <TableCell className="text-right font-medium">
                                                            {student.marks1 !== null ? student.marks1 : 'N/A'}
                                                        </TableCell>
                                                        {selectedComparisonExam && (
                                                            <TableCell className="text-right font-medium">
                                                                {student.marks2 !== null ? student.marks2 : 'N/A'}
                                                            </TableCell>
                                                        )}
                                                    </TableRow>
                                                ))}
                                                {performanceData.tableData.length === 0 && (
                                                    <TableRow>
                                                        <TableCell colSpan={selectedComparisonExam ? 4 : 3} className="text-center h-24">
                                                            No grade data found for this class and subject combination.
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class, subject, and exam to view performance data.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
