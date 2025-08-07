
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
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { mockTeacherClasses } from "@/lib/mock-data";
import { format } from "date-fns";
import type { Student } from "@/lib/types";

type AttendanceStatus = "Present" | "Absent";
type AttendanceRecord = Student & { status: AttendanceStatus };

const COLORS = {
  Present: "hsl(var(--chart-2))",
  Absent: "hsl(var(--destructive))",
};


export default function PrincipalAttendancePage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>(mockTeacherClasses[0]?.id);

    const selectedClass = useMemo(() => mockTeacherClasses.find(c => c.id === selectedClassId), [selectedClassId]);

    const attendanceData: AttendanceRecord[] = useMemo(() => {
        if (!selectedClass) return [];
        // This is mock data. In a real app, you would fetch this from a database.
        return selectedClass.students.map(student => ({
            ...student,
            status: Math.random() > 0.1 ? "Present" : "Absent", // Approx 10% absent
        }));
    }, [selectedClass]);

    const chartData = useMemo(() => {
        const presentCount = attendanceData.filter(s => s.status === 'Present').length;
        const absentCount = attendanceData.length - presentCount;
        return [
            { name: 'Present', value: presentCount, fill: COLORS.Present },
            { name: 'Absent', value: absentCount, fill: COLORS.Absent },
        ];
    }, [attendanceData]);

    const chartConfig = {
      Present: { label: "Present", color: COLORS.Present },
      Absent: { label: "Absent", color: COLORS.Absent },
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Attendance</h1>
                <p className="mt-1 text-muted-foreground">
                    Monitor daily student attendance for any class.
                </p>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Attendance for {format(new Date(), "PPP")}</CardTitle>
                            <CardDescription>
                                Select a class to view the attendance details.
                            </CardDescription>
                        </div>
                        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                            <SelectTrigger className="w-full md:w-[250px]">
                                <SelectValue placeholder="Select a class" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockTeacherClasses.map((c) => (
                                    <SelectItem key={c.id} value={c.id}>
                                        {c.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent className="space-y-8">
                    {selectedClass ? (
                       <div className="grid md:grid-cols-2 gap-8">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Attendance Overview</CardTitle>
                                </CardHeader>
                                <CardContent>
                                     <ChartContainer
                                        config={chartConfig}
                                        className="mx-auto aspect-square h-[250px]"
                                    >
                                        <PieChart>
                                            <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                                            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={60}>
                                                 {chartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))}
                                            </Pie>
                                            <ChartLegend
                                                content={<ChartLegendContent nameKey="name" />}
                                                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                                            />
                                        </PieChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader>
                                    <CardTitle>Attendance Details</CardTitle>
                                </CardHeader>
                                <CardContent className="max-h-[300px] overflow-y-auto">
                                     <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Roll No.</TableHead>
                                                    <TableHead>Student Name</TableHead>
                                                    <TableHead className="text-right">Status</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {attendanceData.map((student) => (
                                                    <TableRow key={student.id}>
                                                        <TableCell>{student.rollNumber}</TableCell>
                                                        <TableCell className="font-medium">{student.name}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Badge variant={student.status === 'Present' ? 'secondary' : 'destructive'}>
                                                                {student.status}
                                                            </Badge>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                       </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Please select a class to view attendance data.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
