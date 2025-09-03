
"use client";

import { useState, useMemo, useEffect, useTransition } from 'react';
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
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Calendar } from "@/components/ui/calendar";
import { getClasses } from '@/lib/actions';
import { addDays, differenceInDays, format } from "date-fns";
import type { Student, TeacherClass, TimeSlot, MasterTimetable, SectionTimetable } from "@/lib/types";
import type { DateRange } from "react-day-picker";
import { timeSlots } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type AttendanceStatus = "Present" | "Absent";
type AttendanceRecord = {
    date: Date;
    status: AttendanceStatus;
};
type StudentAttendanceSummary = Student & {
    presentDays: number;
    absentDays: number;
};

const initialDateRange: DateRange = {
    from: addDays(new Date(), -6),
    to: new Date(),
};

const generateMasterTimetable = (allClasses: TeacherClass[]): MasterTimetable => {
    const masterTimetableResult: MasterTimetable = {};

    allClasses.forEach(cls => {
        if (!masterTimetableResult[cls.name]) {
            masterTimetableResult[cls.name] = {};
        }
        if (cls.section && !masterTimetableResult[cls.name][cls.section]) {
            masterTimetableResult[cls.name][cls.section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };

            const days: (keyof SectionTimetable)[] = ['mon', 'tue', 'wed', 'thu', 'fri'];
            days.forEach(day => {
                timeSlots.forEach(slot => {
                    if (cls.section) {
                         if (slot.isBreak) {
                            masterTimetableResult[cls.name][cls.section][day][slot.time] = { subject: slot.breakName, isBreak: true };
                        } else if (!masterTimetableResult[cls.name][cls.section][day][slot.time]) {
                            masterTimetableResult[cls.name][cls.section][day][slot.time] = { subject: 'Free', teacher: undefined };
                        }
                    }
                });
            });
        }
    });

    return masterTimetableResult;
};

export default function PrincipalAttendancePage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [dateRange, setDateRange] = useState<DateRange | undefined>(initialDateRange);
    const [studentAttendanceData, setStudentAttendanceData] = useState<StudentAttendanceSummary[]>([]);
    const [allClasses, setAllClasses] = useState<TeacherClass[]>([]);
    const [isPending, startTransition] = useTransition();
    const [masterTimetable, setMasterTimetable] = useState<MasterTimetable>({});

    const fetchClassesData = () => {
        startTransition(() => {
            getClasses().then(classes => {
                setAllClasses(classes);
                setMasterTimetable(generateMasterTimetable(classes));
                if (classes.length > 0 && !selectedClassId) {
                    setSelectedClassId(classes[0].id);
                }
            });
        });
    };

    useEffect(() => {
        fetchClassesData();
    }, []);

    const selectedClass = useMemo(() => allClasses.find(c => c.id === selectedClassId), [selectedClassId, allClasses]);

    useEffect(() => {
        if (!selectedClass || !dateRange?.from || !dateRange?.to) {
            setStudentAttendanceData([]);
            return;
        };

        const totalDays = differenceInDays(dateRange.to, dateRange.from) + 1;
        
        const generatedData = selectedClass.students.map(student => {
            let presentCount = 0;
            for (let i = 0; i < totalDays; i++) {
                const isPresent = Math.random() > 0.1; 
                if (isPresent) {
                    presentCount++;
                }
            }
            return {
                ...student,
                presentDays: presentCount,
                absentDays: totalDays - presentCount,
            };
        });
        setStudentAttendanceData(generatedData);
    }, [selectedClass, dateRange]);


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

    const todaysAttendance = useMemo(() => {
        if (!selectedClass) return [];
        return selectedClass.students.map(student => {
            const periods = timeSlots.map(slot => ({
                time: slot.time,
                status: slot.isBreak ? 'Break' : (Math.random() > 0.05 ? 'Present' : 'Absent')
            }));
            return {
                ...student,
                periods,
            };
        });
    }, [selectedClass]);

    const todayDayKey = format(new Date(), 'EEE').toLowerCase() as keyof SectionTimetable;
    const currentTimetable = selectedClass ? masterTimetable[selectedClass.name]?.[selectedClass.section || '']?.[todayDayKey] : null;


    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Student Attendance</h1>
                <p className="mt-1 text-muted-foreground">
                    Monitor student attendance for any class for today or over a selected date range.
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
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div>
                                    <CardTitle>Today's Attendance</CardTitle>
                                    <CardDescription>A period-wise view of student attendance for {format(new Date(), "PPP")}.</CardDescription>
                                </div>
                                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                    <SelectTrigger className="w-full md:w-[250px]">
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allClasses.map((c) => (
                                            <SelectItem key={c.id} value={c.id}>
                                                {c.name}, {c.section} Section
                                            </SelectItem>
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
                                            <TableHead className="sticky left-0 bg-background min-w-[150px]">Student</TableHead>
                                            {timeSlots.map(slot => {
                                                const session = currentTimetable ? currentTimetable[slot.time] : null;
                                                return (
                                                    <TableHead key={slot.time} className="text-center text-xs whitespace-nowrap min-w-[120px]">
                                                        <div>{slot.time}</div>
                                                        {session && !session.isBreak && (
                                                            <div className="font-normal text-muted-foreground">
                                                                <p>{session.subject}</p>
                                                                <p>({session.teacher || 'N/A'})</p>
                                                            </div>
                                                        )}
                                                    </TableHead>
                                                )
                                            })}
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {isPending ? (
                                            <TableRow><TableCell colSpan={timeSlots.length + 1} className="h-24 text-center">Loading...</TableCell></TableRow>
                                        ) : todaysAttendance.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell className="font-medium sticky left-0 bg-background">{student.name}</TableCell>
                                                {student.periods.map((period, i) => (
                                                    <TableCell key={i} className="text-center">
                                                        {period.status === 'Break' ? (
                                                            <span className="text-xs text-muted-foreground">Break</span>
                                                        ) : (
                                                            <Badge className={cn({
                                                                "bg-green-100 text-green-800": period.status === 'Present',
                                                                "bg-red-100 text-red-800": period.status === 'Absent'
                                                            })}>
                                                                {period.status}
                                                            </Badge>
                                                        )}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))}
                                        {!isPending && todaysAttendance.length === 0 && (
                                            <TableRow><TableCell colSpan={timeSlots.length + 1} className="h-24 text-center">Select a class to view today's attendance.</TableCell></TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="history">
                     <Card className="mt-4">
                        <CardHeader>
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                                <div>
                                    <CardTitle>Attendance History for {formattedDateRange}</CardTitle>
                                    <CardDescription>
                                        Select a class and a date range to view the historical attendance summary.
                                    </CardDescription>
                                </div>
                                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                    <SelectTrigger className="w-full md:w-[250px]">
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allClasses.map((c) => (
                                            <SelectItem key={c.id} value={c.id}>
                                                {c.name}, {c.section} Section
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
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
                                    {selectedClass && studentAttendanceData.length > 0 ? (
                                    <div className="grid gap-8">
                                            <Card>
                                                <CardHeader>
                                                    <CardTitle>Attendance Overview Chart</CardTitle>
                                                </CardHeader>
                                                <CardContent>
                                                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                                        <BarChart data={studentAttendanceData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                                                            <CartesianGrid vertical={false} />
                                                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                                                            <YAxis />
                                                            <ChartTooltip content={<ChartTooltipContent />} />
                                                            <Bar dataKey="presentDays" fill="var(--color-present)" radius={4} />
                                                        </BarChart>
                                                    </ChartContainer>
                                                </CardContent>
                                            </Card>
                                    </div>
                                    ) : (
                                        <p className="text-center text-muted-foreground py-8">Please select a class to view attendance data.</p>
                                    )}
                                </div>
                            </div>
                            {selectedClass && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Attendance Details</CardTitle>
                                        <CardDescription>Total present and absent days for each student in the selected range.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="max-h-[400px] overflow-y-auto">
                                        <div className="overflow-x-auto">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Roll No.</TableHead>
                                                        <TableHead>Student Name</TableHead>
                                                        <TableHead>Present Days</TableHead>
                                                        <TableHead className="text-right">Absent Days</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {studentAttendanceData.map((student) => (
                                                        <TableRow key={student.id}>
                                                            <TableCell>{student.rollNumber}</TableCell>
                                                            <TableCell className="font-medium">{student.name}</TableCell>
                                                            <TableCell>
                                                                <Badge variant="secondary">{student.presentDays}</Badge>
                                                            </TableCell>
                                                            <TableCell className="text-right">
                                                                <Badge variant={student.absentDays > 0 ? 'destructive' : 'secondary'}>{student.absentDays}</Badge>
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                    {studentAttendanceData.length === 0 && (
                                                        <TableRow>
                                                            <TableCell colSpan={4} className="h-24 text-center">
                                                                {selectedClass ? "Generating data..." : "No data available."}
                                                            </TableCell>
                                                        </TableRow>
                                                    )}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
