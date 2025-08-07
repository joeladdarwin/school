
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { MasterTimetable, ClassTimetable, ClassSession, Timetable } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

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

const ALL_TEACHERS = [
    'Teacher1', 'Teacher2', 'Teacher3', 'Teacher4', 'Teacher5',
    'Teacher6', 'Teacher7', 'Teacher8', 'Teacher9', 'Teacher10'
];

type DialogInfo = {
    day: (typeof DAYS_OF_WEEK)[number];
    time: string;
    className: string;
    section: string;
}

export default function PrincipalTimetablePage() {
    const [selectedClass, setSelectedClass] = useState<string | undefined>(ALL_CLASSES[0]);
    const [todayIndex, setTodayIndex] = useState(-1);
    const [isAssignStaffModalOpen, setIsAssignStaffModalOpen] = useState(false);
    const [dialogInfo, setDialogInfo] = useState<DialogInfo | null>(null);
    const [selectedTeacher, setSelectedTeacher] = useState<string | undefined>();
    
    useEffect(() => {
        const day = new Date().getDay() - 1;
        if(day >= 0 && day < 5) {
            setTodayIndex(day);
        }
    }, []);
    
    const [masterTimetable, setMasterTimetable] = useState<MasterTimetable>({});

    useEffect(() => {
        const subjects = {
          'Teacher1': 'English', 'Teacher2': 'Tamil', 'Teacher3': 'Maths', 'Teacher4': 'Physics',
          'Teacher5': ['English', 'Social'], 'Teacher6': 'Tamil', 'Teacher7': 'Maths', 'Teacher8': 'Chemistry',
          'Teacher9': 'Computer Sci', 'Teacher10': 'Computer Sci'
        };

        function createEmptyTimetable(): Timetable[] {
          return timeSlots.map(time => {
            const row: any = { time };
            DAYS_OF_WEEK.forEach(day => row[day] = {});
            if (["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)) {
              row.isBreak = true;
              const breakName = time === "12:30 - 13:00" ? "Lunch Break" : "Tea Break";
              DAYS_OF_WEEK.forEach(day => row[day] = { subject: breakName });
            }
            return row;
          });
        }

        function assignPeriod(timetable: Timetable[], day: (typeof DAYS_OF_WEEK)[number], time: string, subject: string, className: string) {
          const timeIndex = timeSlots.indexOf(time);
          if (timeIndex !== -1 && !timetable[timeIndex][day].subject) {
            timetable[timeIndex][day] = { subject, class: className };
            return true;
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

            DAYS_OF_WEEK.forEach(day => {
                timeSlots.forEach(time => {
                    if (["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time)) return;

                    const assignedTeachersThisSlot: Set<string> = new Set();
                    const assignedClassesThisSlot: Set<string> = new Set();

                    allClassSections.forEach(className => {
                        if (assignedClassesThisSlot.has(className)) return;

                        if (className.startsWith('VI') && Math.random() < 0.2) {
                            assignedClassesThisSlot.add(className);
                            return;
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

        const teacherIdToTimetableMap = generateFullSchoolTimetable();
        const masterTimetableResult: MasterTimetable = {};
        
        const allTeacherIds = Object.keys(teacherIdToTimetableMap);
        allTeacherIds.forEach(teacherId => {
            const teacherTimetable = teacherIdToTimetableMap[teacherId];
            if (teacherTimetable) {
                teacherTimetable.forEach(row => {
                    DAYS_OF_WEEK.forEach(day => {
                        const session = row[day];
                        if (session?.class) {
                            const [standard, section] = session.class.split(' ');
                            const className = `Class ${standard}`;
                            
                            if (!masterTimetableResult[className]) masterTimetableResult[className] = {};
                            if (!masterTimetableResult[className][section]) masterTimetableResult[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                            if(!masterTimetableResult[className][section][day]) masterTimetableResult[className][section][day] = {};
                            masterTimetableResult[className][section][day][row.time] = { subject: session.subject, teacher: teacherId };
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

        // Fill in any gaps with 'Free' periods
        ALL_CLASSES.forEach(className => {
            ["A", "B", "C", "D"].forEach(section => {
                 if (!masterTimetableResult[className]) masterTimetableResult[className] = {};
                 if (!masterTimetableResult[className][section]) masterTimetableResult[className][section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };

                DAYS_OF_WEEK.forEach(day => {
                    if (!masterTimetableResult[className][section][day]) masterTimetableResult[className][section][day] = {};
                    timeSlots.forEach(time => {
                        const isBreak = ["10:30 - 10:45", "12:30 - 13:00", "14:30 - 14:45"].includes(time);
                        if(!isBreak && !masterTimetableResult[className][section][day][time]){
                            masterTimetableResult[className][section][day][time] = { subject: 'Free' }
                        }
                    })
                })
            })
        })
        setMasterTimetable(masterTimetableResult);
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

    const availableTeachers = useMemo(() => {
        if (!dialogInfo) return [];

        const { day, time } = dialogInfo;
        const busyTeachers = new Set<string>();

        // Find all teachers who are busy at this specific time and day
        ALL_CLASSES.forEach(className => {
            sections.forEach(section => {
                const session = masterTimetable[className]?.[section]?.[day]?.[time];
                if (session?.teacher) {
                    busyTeachers.add(session.teacher);
                }
            });
        });

        return ALL_TEACHERS.filter(teacher => !busyTeachers.has(teacher));
    }, [dialogInfo, masterTimetable, sections]);
    
    const handleOpenAssignStaffModal = (day: (typeof DAYS_OF_WEEK)[number], time: string, className: string, section: string) => {
        setDialogInfo({day, time, className, section});
        setSelectedTeacher(undefined);
        setIsAssignStaffModalOpen(true);
    }
    
    const handleAssignStaff = () => {
        if(!dialogInfo || !selectedTeacher) return;
        
        const {className, section, day, time} = dialogInfo;
        
        const newMasterTimetable = JSON.parse(JSON.stringify(masterTimetable));
        
        const teacherSubjects = {
          'Teacher1': 'English', 'Teacher2': 'Tamil', 'Teacher3': 'Maths', 'Teacher4': 'Physics',
          'Teacher5': ['English', 'Social'], 'Teacher6': 'Tamil', 'Teacher7': 'Maths', 'Teacher8': 'Chemistry',
          'Teacher9': 'Computer Sci', 'Teacher10': 'Computer Sci'
        };

        const subject = teacherSubjects[selectedTeacher as keyof typeof teacherSubjects];

        newMasterTimetable[className][section][day][time] = {
            teacher: selectedTeacher,
            subject: Array.isArray(subject) ? subject[0] : subject
        };
        
        setMasterTimetable(newMasterTimetable);
        setIsAssignStaffModalOpen(false);
    }

    const renderCell = (session: ClassSession | undefined, day: (typeof DAYS_OF_WEEK)[number], time: string, className: string, section: string) => {
        if (!session || !session.subject) {
            return (
                <div className={cn("relative group py-2 border-b last:border-b-0 h-[45px] flex items-center px-1 rounded-sm", subjectColors['Free'])}>
                    <span className="font-semibold text-xs">{section}: Free</span>
                    <DialogTrigger asChild>
                         <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button size="icon" variant="ghost" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 bg-background/50 hover:bg-background/80" onClick={() => handleOpenAssignStaffModal(day, time, className, section)}>
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Assign Staff</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </DialogTrigger>
                </div>
            )
        }
        
        if (session.subject === "Free") {
             return (
                <div className={cn("relative group py-2 border-b last:border-b-0 h-[45px] flex items-center px-1 rounded-sm", subjectColors['Free'])}>
                    <span className="font-semibold text-xs">{section}: Free</span>
                     <DialogTrigger asChild>
                       <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button size="icon" variant="ghost" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 bg-background/50 hover:bg-background/80" onClick={() => handleOpenAssignStaffModal(day, time, className, section)}>
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Assign Staff</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </DialogTrigger>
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
      <Dialog open={isAssignStaffModalOpen} onOpenChange={setIsAssignStaffModalOpen}>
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
                                        <TableHead key={day} className={cn("font-bold text-center", { 'border-x-2 border-destructive': index === todayIndex })}>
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
                                                                    {renderCell(classTimetable[section]?.[day]?.[time], day, time, selectedClass || '', section)}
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
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Assign Staff</DialogTitle>
                <CardDescription>
                    Assign a free teacher to {dialogInfo?.className} {dialogInfo?.section} on {dialogInfo && DAY_HEADERS[DAYS_OF_WEEK.indexOf(dialogInfo.day)]} at {dialogInfo && formatTime12Hour(dialogInfo.time)}.
                </CardDescription>
            </DialogHeader>
            <div className="py-4">
                <RadioGroup value={selectedTeacher} onValueChange={setSelectedTeacher}>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {availableTeachers.length > 0 ? availableTeachers.map(teacher => (
                             <div key={teacher} className="flex items-center space-x-2 border p-3 rounded-md">
                                <RadioGroupItem value={teacher} id={teacher} />
                                <Label htmlFor={teacher} className="flex-grow">{teacher}</Label>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground text-center py-4">No teachers are available for this time slot.</p>
                        )}
                    </div>
                </RadioGroup>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsAssignStaffModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAssignStaff} disabled={!selectedTeacher}>Assign</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    );
}

    