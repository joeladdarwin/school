
"use client";

import { useState, useMemo, useEffect } from 'react';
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
import type { MasterTimetable, ClassTimetable, ClassSession, Timetable } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_CLASSES = [
    "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"
];
const DAYS_OF_WEEK = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const DAY_HEADERS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = [
    "09:00 - 09:45",
    "09:45 - 10:30",
    "10:30 - 10:45", // Tea Break
    "10:45 - 11:30",
    "11:30 - 12:15",
    "12:15 - 12:30", // Short period before lunch
    "12:30 - 13:00", // Lunch Break
    "13:00 - 13:45",
    "13:45 - 14:30",
    "14:30 - 14:45", // Tea Break
    "14:45 - 15:30",
    "15:30 - 16:15",
];

// Function to convert 24-hour time to AM/PM format
const formatTime12Hour = (time24: string): string => {
    const [start, end] = time24.split(' - ');

    const formatPart = (part: string) => {
        const [hours, minutes] = part.split(':').map(Number);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert 0 to 12
        return `${formattedHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    }

    return `${formatPart(start)} - ${formatPart(end)}`;
};

const subjectColors: Record<string, string> = {
    'English': 'bg-blue-100 text-blue-800',
    'Tamil': 'bg-green-100 text-green-800',
    'Maths': 'bg-yellow-100 text-yellow-800',
    'Physics': 'bg-purple-100 text-purple-800',
    'Social': 'bg-orange-100 text-orange-800',
    'Chemistry': 'bg-pink-100 text-pink-800',
    'Computer Sci': 'bg-gray-200 text-gray-800',
    'Free': 'bg-accent/20 text-accent-foreground/80'
};

export default function PrincipalTimetablePage() {
    const [selectedClass, setSelectedClass] = useState<string | undefined>(ALL_CLASSES[0]);
    const [todayIndex, setTodayIndex] = useState(-1);

    useEffect(() => {
        // Monday is 1, Sunday is 0. We want Monday to be 0.
        const day = new Date().getDay() - 1;
        if(day >= 0 && day < 5) {
            setTodayIndex(day);
        }
    }, []);
    
    const masterTimetable: MasterTimetable = useMemo(() => {
        const subjects = {
          'Teacher1': 'English', 
          'Teacher2': 'Tamil', 
          'Teacher3': 'Maths', 
          'Teacher4': 'Physics',
          'Teacher5': ['English', 'Social'], 
          'Teacher6': 'Tamil', 
          'Teacher7': 'Maths', 
          'Teacher8': 'Chemistry',
          'Teacher9': 'Computer Sci', 
          'Teacher10': 'Computer Sci'
        };

        const days = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;

        function createEmptyTimetable(): Timetable[] {
          return timeSlots.map(time => {
            const row: any = { time };
            days.forEach(day => row[day] = {});
            if (time === "10:30 - 10:45" || time === "14:30 - 14:45") {
              row.isBreak = true;
              days.forEach(day => row[day] = { subject: 'Tea Break' });
            }
             if (time === "12:15 - 12:30") {
              row.isBreak = false; // Not a full break, but short period
            }
            if (time === "12:30 - 13:00") {
              row.isBreak = true;
              days.forEach(day => row[day] = { subject: 'Lunch Break' });
            }
            return row;
          });
        }

        function assignPeriod(timetable: Timetable[], day: (typeof days)[number], time: string, subject: string, className: string) {
          const timeIndex = timeSlots.indexOf(time);
          if (timeIndex !== -1) {
            if (!timetable[timeIndex][day].subject) {
              timetable[timeIndex][day] = { subject, class: className };
              return true;
            }
          }
          return false;
        }
        
        const teacherAssignments: Record<string, any[]> = {};

        function generateFullSchoolTimetable() {
            const fullTimetable: Record<string, Timetable[]> = {};
            for (let i = 1; i <= 10; i++) {
                teacherAssignments[`Teacher${i}`] = [];
                fullTimetable[`Teacher${i}`] = createEmptyTimetable();
            }

            const classes = ["VI", "VII", "VIII", "IX", "X", "XI", "XII"];
            const sections = ["A", "B", "C", "D"];
            const allClassSections = classes.flatMap(cls => sections.map(sec => `${cls} ${sec}`));

            days.forEach(day => {
                timeSlots.forEach(time => {
                    if (["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)) return; // Skip breaks

                    const assignedTeachersThisSlot: Set<string> = new Set();
                    const assignedClassesThisSlot: Set<string> = new Set();

                    allClassSections.forEach(className => {
                        if (assignedClassesThisSlot.has(className)) return;

                        // Make some periods free for Class VI
                        if (className.startsWith('VI') && Math.random() < 0.2) { // 20% chance of a free period
                            assignedClassesThisSlot.add(className);
                            return; // Skip assigning a teacher
                        }

                        let teacherId = `Teacher${(Math.floor(Math.random() * 10) + 1)}`;
                        let attempts = 0;
                        while (assignedTeachersThisSlot.has(teacherId) && attempts < 10) {
                            teacherId = `Teacher${(Math.floor(Math.random() * 10) + 1)}`;
                            attempts++;
                        }

                        if (!assignedTeachersThisSlot.has(teacherId)) {
                            let subject: string;
                            const teacherSubjects = subjects[teacherId as keyof typeof subjects];
                            if (Array.isArray(teacherSubjects)) {
                                subject = teacherSubjects[Math.floor(Math.random() * teacherSubjects.length)];
                            } else {
                                subject = teacherSubjects as string;
                            }

                            const assigned = assignPeriod(fullTimetable[teacherId], day, time, subject, className);
                            if (assigned) {
                                teacherAssignments[teacherId].push({ day, time, class: className, subject });
                                assignedTeachersThisSlot.add(teacherId);
                                assignedClassesThisSlot.add(className);
                            }
                        }
                    });
                });
            });

            return fullTimetable;
        }

        const teacherIdToTimetableMap: Record<string, Timetable[]> = generateFullSchoolTimetable();

        const masterTimetableResult: MasterTimetable = {};
        const teacherIds = Object.keys(teacherIdToTimetableMap);

        teacherIds.forEach(teacherId => {
            const teacherTimetable = teacherIdToTimetableMap[teacherId];
            if (teacherTimetable) {
                teacherTimetable.forEach(row => {
                    days.forEach(day => {
                        const session = row[day];
                        if (session?.class) {
                            const [standard, section] = session.class.split(' ');
                            const className = `Class ${standard}`;
                            
                            if (!masterTimetableResult[className]) {
                                masterTimetableResult[className] = {};
                            }
                            if (!masterTimetableResult[className][section]) {
                                masterTimetableResult[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                                timeSlots.forEach(t => {
                                    days.forEach(d => {
                                        if(!masterTimetableResult[className][section][d]) masterTimetableResult[className][section][d] = {};
                                        if(!masterTimetableResult[className][section][d][t]) {
                                            masterTimetableResult[className][section][d][t] = {};
                                        }
                                    })
                                })
                            }
                            
                            masterTimetableResult[className][section][day][row.time] = {
                                subject: session.subject,
                                teacher: teacherId
                            };
                        }

                        if(row.isBreak) {
                            for (const standard of ["VI", "VII", "VIII", "IX", "X", "XI", "XII"]) {
                                const className = `Class ${standard}`;
                                for (const section of ["A", "B", "C", "D"]) {
                                    if (!masterTimetableResult[className]) masterTimetableResult[className] = {};
                                    if (!masterTimetableResult[className][section]) masterTimetableResult[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                                    if (!masterTimetableResult[className][section][day]) masterTimetableResult[className][section][day] = {};
                                    
                                    masterTimetableResult[className][section][day][row.time] = { subject: row[day].subject, isBreak: true };
                                }
                            }
                        }
                    });
                });
            }
        });
        return masterTimetableResult;
    }, []);

    
    const classTimetable: ClassTimetable | null = useMemo(() => {
        return selectedClass ? masterTimetable[selectedClass] : null;
    }, [selectedClass, masterTimetable]);
    
    const sortedTimeSlots = useMemo(() => {
        return [...timeSlots].sort((a, b) => {
            const timeA = parseInt(a.split(':')[0], 10) * 60 + parseInt(a.split(':')[1].split(' ')[0], 10);
            const timeB = parseInt(b.split(':')[0], 10) * 60 + parseInt(b.split(':')[1].split(' ')[0], 10);
            return timeA - timeB;
        });
    }, []);


    const sections = useMemo(() => {
        return classTimetable ? Object.keys(classTimetable).sort() : [];
    }, [classTimetable]);


    const renderCell = (session: ClassSession | undefined, section: string, isBreak: boolean) => {
        if (isBreak) return null;

        if (!session || !session.subject) {
            const colorClass = subjectColors['Free'];
            return (
                <div className={cn("py-2 border-b last:border-b-0 h-[45px] flex items-center px-1 rounded-sm", colorClass)}>
                    <span className="font-semibold text-xs">{section}: Free</span>
                </div>
            )
        }
        
        const colorClass = subjectColors[session.subject] || 'bg-gray-100 text-gray-800';

        return (
            <div className={cn("py-1 border-b last:border-b-0 h-[45px] px-1 rounded-sm", colorClass)}>
                 <div className="font-semibold text-xs">{section}: {session.subject}</div>
                 <div className="text-xs">{session.teacher}</div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Master Timetable</h1>
                <p className="mt-1 text-muted-foreground">
                    Select a class to view the weekly schedule for all its sections.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                         <div>
                            <CardTitle>Class Schedule</CardTitle>
                            <CardDescription>
                                Select a class from the dropdown to see its consolidated timetable.
                            </CardDescription>
                        </div>
                        <Select value={selectedClass} onValueChange={setSelectedClass}>
                            <SelectTrigger className="w-full md:w-[250px]">
                                <SelectValue placeholder="Select a class" />
                            </SelectTrigger>
                            <SelectContent>
                                {ALL_CLASSES.map((id) => (
                                    <SelectItem key={id} value={id}>
                                        {id}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    {classTimetable ? (
                        <div className="overflow-x-auto">
                           <Table className="min-w-full table-fixed">
                              <TableHeader>
                                  <TableRow>
                                      <TableHead className="font-bold w-[160px] align-middle">Time</TableHead>
                                      {DAY_HEADERS.map((day, index) => (
                                        <TableHead key={day} className={cn("font-bold", { 'border-x-2 border-destructive': index === todayIndex })}>
                                            {day}
                                        </TableHead>
                                      ))}
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                  {sortedTimeSlots.map((time, index) => {
                                      const firstSection = sections[0];
                                      if(!classTimetable || !firstSection || !classTimetable[firstSection]?.mon) return null;
                                      
                                      const isBreak = classTimetable[firstSection]?.mon[time]?.isBreak || false;
                                      const breakName = isBreak && classTimetable[firstSection].mon[time].subject ? classTimetable[firstSection].mon[time].subject : '';
                                      
                                      return (
                                           <TableRow key={index} className={cn(isBreak && 'bg-muted/50')}>
                                              <TableCell className="font-medium whitespace-nowrap align-middle">
                                                <div className="font-bold">{formatTime12Hour(time)}</div>
                                                {isBreak && (
                                                    <div className="text-sm text-muted-foreground font-semibold pt-1">
                                                        {breakName}
                                                    </div>
                                                )}
                                              </TableCell>
                                              {DAYS_OF_WEEK.map((day, dayIndex) => (
                                                  <TableCell key={day} className={cn("p-1 align-top space-y-1", { 'border-x-2 border-destructive': dayIndex === todayIndex })}>
                                                     <div className="flex flex-col gap-1">
                                                          {isBreak ? (
                                                            <div className="p-4 h-full">&nbsp;</div>
                                                          ) : (
                                                            sections.map(section => (
                                                                <div key={`${section}-${day}`} className="">
                                                                    {renderCell(classTimetable[section]?.[day]?.[time], section, isBreak)}
                                                                </div>
                                                             ))
                                                          )}
                                                     </div>
                                                  </TableCell>
                                              ))}
                                          </TableRow>
                                      )
                                  })}
                              </TableBody>
                          </Table>
                        </div>
                    ) : (
                         <p className="text-center text-muted-foreground py-8">Please select a class to view its timetable.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
