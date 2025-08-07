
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
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegendContent } from "@/components/ui/chart";

import { mockTeacherClasses, mockGradeData, exams } from "@/lib/mock-data";
import type { TeacherClass, Student } from '@/lib/types';

export default function PerformancePage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>(mockTeacherClasses[0]?.id);
    const [selectedExam, setSelectedExam] = useState<string | undefined>(exams[0]);

    const selectedClass = useMemo(() => mockTeacherClasses.find(c => c.id === selectedClassId), [selectedClassId]);

    const performanceData = useMemo(() => {
        if (!selectedClassId || !selectedExam) return { chartData: [], tableData: [] };

        const classGrades = mockGradeData.find(c => c.classId === selectedClassId);
        const examResults = classGrades?.results.find(r => r.examName === selectedExam);

        if (!examResults || !selectedClass) return { chartData: [], tableData: [] };
        
        const gradeRanges = [
            { name: "0-40", count: 0 },
            { name: "41-60", count: 0 },
            { name: "61-80", count: 0 },
            { name: "81-90", count: 0 },
            { name: "91-100", count: 0 },
        ];

        const tableData = selectedClass.students.map(student => {
            const grade = examResults.grades.find(g => g.studentId === student.id);
            const marks = grade?.marks ?? null;
            
            if (marks !== null) {
                if (marks <= 40) gradeRanges[0].count++;
                else if (marks <= 60) gradeRanges[1].count++;
                else if (marks <= 80) gradeRanges[2].count++;
                else if (marks <= 90) gradeRanges[3].count++;
                else gradeRanges[4].count++;
            }
            
            return {
                ...student,
                marks: marks,
            };
        });

        return { chartData: gradeRanges, tableData: tableData.sort((a,b) => a.rollNumber - b.rollNumber) };

    }, [selectedClassId, selectedExam, selectedClass]);
    
    const chartConfig = {
      students: {
        label: "Students",
        color: "hsl(var(--primary))",
      },
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Performance Analytics</h1>
                <p className="mt-1 text-muted-foreground">
                    Analyze student performance and visualize grade distributions.
                </p>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Performance Overview</CardTitle>
                            <CardDescription>
                                Select a class and an exam to view analytics.
                            </CardDescription>
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger className="w-full md:w-[250px]">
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
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-8">
                    {selectedClass && selectedExam ? (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Grade Distribution</CardTitle>
                                    <CardDescription>Number of students in each mark range for the {selectedExam}.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                      <BarChart accessibilityLayer data={performanceData.chartData}>
                                        <XAxis
                                          dataKey="name"
                                          tickLine={false}
                                          tickMargin={10}
                                          axisLine={false}
                                          tickFormatter={(value) => value}
                                        />
                                        <YAxis />
                                        <ChartTooltip
                                          cursor={false}
                                          content={<ChartTooltipContent hideLabel />}
                                        />
                                        <Bar dataKey="count" fill="var(--color-students)" radius={4} />
                                      </BarChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>
                            
                             <Card>
                                <CardHeader>
                                    <CardTitle>Individual Scores</CardTitle>
                                    <CardDescription>
                                        Detailed list of student marks for the selected exam.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                     <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Roll No.</TableHead>
                                                    <TableHead>Student Name</TableHead>
                                                    <TableHead className="text-right">Marks (out of 100)</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {performanceData.tableData.map((student) => (
                                                    <TableRow key={student.id}>
                                                        <TableCell>{student.rollNumber}</TableCell>
                                                        <TableCell className="font-medium">{student.name}</TableCell>
                                                        <TableCell className="text-right font-medium">
                                                            {student.marks !== null ? student.marks : 'N/A'}
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class and an exam to view performance data.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
