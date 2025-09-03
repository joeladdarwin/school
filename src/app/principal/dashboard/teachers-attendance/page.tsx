
"use client";

import { useState, useMemo, useEffect, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Calendar } from "@/components/ui/calendar";
import { getStaffDirectory } from "@/lib/actions";
import { addDays, differenceInDays, format } from "date-fns";
import type { StaffMember } from "@/lib/types";
import type { DateRange } from "react-day-picker";
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type TeacherAttendanceSummary = StaffMember & {
    presentDays: number;
    absentDays: number;
};

const initialDateRange: DateRange = {
    from: addDays(new Date(), -6),
    to: new Date(),
};

export default function PrincipalTeachersAttendancePage() {
    const [dateRange, setDateRange] = useState<DateRange | undefined>(initialDateRange);
    const [teacherAttendanceData, setTeacherAttendanceData] = useState<TeacherAttendanceSummary[]>([]);
    const [staffDirectory, setStaffDirectory] = useState<StaffMember[]>([]);
    const [isPending, startTransition] = useTransition();
    
    useEffect(() => {
        startTransition(() => {
            getStaffDirectory().then(setStaffDirectory);
        });
    }, []);

    useEffect(() => {
        if (!dateRange?.from || !dateRange?.to || staffDirectory.length === 0) {
            setTeacherAttendanceData([]);
            return;
        };

        const totalDays = differenceInDays(dateRange.to, dateRange.from) + 1;
        
        const generatedData = staffDirectory.map(teacher => {
            let presentCount = 0;
            // This is mock data generation for the range
            for (let i = 0; i < totalDays; i++) {
                const isPresent = Math.random() > 0.05; // Approx 5% absent
                if (isPresent) {
                    presentCount++;
                }
            }
            return {
                ...teacher,
                presentDays: presentCount,
                absentDays: totalDays - presentCount,
            };
        });
        setTeacherAttendanceData(generatedData);
    }, [dateRange, staffDirectory]);


    const chartConfig = {
      present: {
        label: "Present Days",
        color: "hsl(var(--chart-2))",
      },
      absent: {
        label: "Absent Days",
        color: "hsl(var(--destructive))",
      },
    };
    
    const formattedDateRange = useMemo(() => {
        if(!dateRange?.from) return "Select a date range";
        if(!dateRange.to) return format(dateRange.from, "PPP");
        return `${format(dateRange.from, "PPP")} - ${format(dateRange.to, "PPP")}`;
    }, [dateRange]);

    const todaysTeacherAttendance = useMemo(() => {
        return staffDirectory.map(staff => ({
            ...staff,
            status: Math.random() > 0.05 ? 'Present' : 'Absent'
        }));
    }, [staffDirectory]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Teacher Attendance</h1>
                <p className="mt-1 text-muted-foreground">
                    Monitor teacher attendance for today or over a selected date range.
                </p>
            </div>
             <Tabs defaultValue="today">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="today">Today's Attendance</TabsTrigger>
                    <TabsTrigger value="history">Attendance History</TabsTrigger>
                </TabsList>
                <TabsContent value="today">
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Today's Attendance</CardTitle>
                            <CardDescription>A quick overview of teacher attendance for {format(new Date(), "PPP")}.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Staff Name</TableHead>
                                            <TableHead>Department</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isPending ? (
                                            <TableRow><TableCell colSpan={3} className="h-24 text-center">Loading...</TableCell></TableRow>
                                        ) : todaysTeacherAttendance.map(staff => (
                                            <TableRow key={staff.id}>
                                                <TableCell className="font-medium">{staff.firstName} {staff.lastName}</TableCell>
                                                <TableCell>{staff.department}</TableCell>
                                                <TableCell>
                                                    <Badge className={cn({
                                                        "bg-green-100 text-green-800": staff.status === 'Present',
                                                        "bg-red-100 text-red-800": staff.status === 'Absent'
                                                    })}>{staff.status}</Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="history">
                     <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Attendance History for {formattedDateRange}</CardTitle>
                            <CardDescription>
                                Select a date range to view the historical attendance summary for all teachers.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="md:col-span-1 flex justify-center">
                                <Calendar
                                        mode="range"
                                        selected={dateRange}
                                        onSelect={setDateRange}
                                        className="rounded-md border"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    {teacherAttendanceData.length > 0 ? (
                                    <div className="grid gap-8">
                                            <Card>
                                                <CardHeader>
                                                    <CardTitle>Attendance Overview Chart</CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                                        <BarChart data={teacherAttendanceData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                                                            <CartesianGrid vertical={false} />
                                                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} angle={-45} textAnchor="end" height={60} />
                                                            <YAxis />
                                                            <ChartTooltip content={<ChartTooltipContent />} />
                                                            <Bar dataKey="presentDays" fill="var(--color-present)" radius={4} />
                                                        </BarChart>
                                                    </ChartContainer>
                                                </CardContent>
                                            </Card>
                                    </div>
                                    ) : (
                                        <p className="text-center text-muted-foreground py-8">Select a date range to view attendance data.</p>
                                    )}
                                </div>
                            </div>
                            
                            <Card>
                                <CardHeader>
                                    <CardTitle>Attendance Details</CardTitle>
                                    <CardDescription>Total present and absent days for each teacher in the selected range.</CardDescription>
                                </CardHeader>
                                <CardContent className="max-h-[400px] overflow-y-auto">
                                    <div className="overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Teacher Name</TableHead>
                                                    <TableHead>Department</TableHead>
                                                    <TableHead>Present Days</TableHead>
                                                    <TableHead className="text-right">Absent Days</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {teacherAttendanceData.map((teacher) => (
                                                    <TableRow key={teacher.id}>
                                                        <TableCell className="font-medium">{teacher.firstName} {teacher.lastName}</TableCell>
                                                        <TableCell>{teacher.department}</TableCell>
                                                        <TableCell>
                                                            <Badge variant="secondary">{teacher.presentDays}</Badge>
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <Badge variant={teacher.absentDays > 0 ? 'destructive' : 'secondary'}>{teacher.absentDays}</Badge>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                                {teacherAttendanceData.length === 0 && (
                                                    <TableRow>
                                                        <TableCell colSpan={4} className="h-24 text-center">
                                                            No attendance data to display for the selected range.
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        
                        </CardContent>
                    </Card>
                </TabsContent>
             </Tabs>
        </div>
    );
}
