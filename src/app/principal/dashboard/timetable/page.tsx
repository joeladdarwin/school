
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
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
  DialogDescription,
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
import type { MasterTimetable, ClassTimetable, ClassSession, TimeSlot, TeacherClass } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Plus, Edit } from "lucide-react";
import { getClasses } from '@/lib/actions';

const DAYS_OF_WEEK = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const DAY_HEADERS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots: TimeSlot[] = [
    { time: "09:00 - 09:45" },
    { time: "09:45 - 10:30" },
    { time: "10:30 - 10:45", isBreak: true, breakName: "Tea Break" },
    { time: "10:45 - 11:30" },
    { time: "11:30 - 12:15" },
    { time: "12:15 - 12:30" },
    { time: "12:30 - 13:00", isBreak: true, breakName: "Lunch Break" },
    { time: "13:00 - 13:45" },
    { time: "13:45 - 14:30" },
    { time: "14:30 - 14:45", isBreak: true, breakName: "Tea Break" },
    { time: "14:45 - 15:30" },
    { time: "15:30 - 16:15" },
];

const formatTime12Hour = (time24: string): string => {
    if (!time24 || !time24.includes(' - ')) return time24;
    const [start, end] = time24.split(' - ');
    const formatPart = (part: string) => {
        const [hours, minutes] = part.split(':').map(Number);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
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

const TEACHER_SUBJECTS: Record<string, string | string[]> = {
  'Teacher1': 'English', 'Teacher2': 'Tamil', 'Teacher3': 'Maths', 'Teacher4': 'Physics',
  'Teacher5': ['English', 'Social'], 'Teacher6': 'Tamil', 'Teacher7': 'Maths', 'Teacher8': 'Chemistry',
  'Teacher9': 'Computer Sci', 'Teacher10': 'Computer Sci'
};
const ALL_TEACHERS = Object.keys(TEACHER_SUBJECTS);

type DialogInfo = {
    day: (typeof DAYS_OF_WEEK)[number];
    time: string;
    className: string;
    section: string;
}

export default function PrincipalTimetablePage() {
    const [allClasses, setAllClasses] = useState<TeacherClass[]>([]);
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [todayIndex, setTodayIndex] = useState(-1);
    const [isAssignStaffModalOpen, setIsAssignStaffModalOpen] = useState(false);
    const [dialogInfo, setDialogInfo] = useState<DialogInfo | null>(null);
    const [selectedAssignment, setSelectedAssignment] = useState<string | undefined>();
    
    useEffect(() => {
        getClasses().then(data => {
            setAllClasses(data);
            if (data.length > 0) {
                setSelectedClassId(data[0].id);
            }
        });
        const day = new Date().getDay() - 1;
        if(day >= 0 && day < 5) {
            setTodayIndex(day);
        }
    }, []);
    
    const [masterTimetable, setMasterTimetable] = useState<MasterTimetable>({});

    useEffect(() => {
        function createEmptyTimetable(): TimeSlot[] {
          return timeSlots.map(slot => {
            const row: any = { time: slot.time };
            DAYS_OF_WEEK.forEach(day => row[day] = {});
            if (slot.isBreak) {
              row.isBreak = true;
              DAYS_OF_WEEK.forEach(day => row[day] = { subject: slot.breakName });
            }
            return row;
          });
        }

        function assignPeriod(timetable: TimeSlot[], day: (typeof DAYS_OF_WEEK)[number], time: string, subject: string, className: string) {
          const timeIndex = timeSlots.findIndex(s => s.time === time);
          if (timeIndex !== -1 && !timetable[timeIndex][day].subject) {
            timetable[timeIndex][day] = { subject, class: className };
            return true;
          }
          return false;
        }
        
        const teacherAssignments: Record<string, any[]> = {};

        function generateFullSchoolTimetable() {
            const fullTimetable: Record<string, TimeSlot[]> = {};
            for (let i = 1; i <= 10; i++) {
                teacherAssignments[`Teacher${i}`] = [];
                fullTimetable[`Teacher${i}`] = createEmptyTimetable();
            }

            const classes = [...new Set(allClasses.map(c => c.name.replace('Class ', '').trim()))];
            const sections = [...new Set(allClasses.map(c => c.section).filter(Boolean) as string[])];
            if(sections.length === 0) sections.push("A", "B", "C", "D");
            const allClassSections = classes.flatMap(cls => sections.map(sec => `${cls} ${sec}`));

            DAYS_OF_WEEK.forEach(day => {
                timeSlots.forEach(slot => {
                    if (slot.isBreak) return;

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
                            const teacherSubjects = TEACHER_SUBJECTS[teacherId as keyof typeof TEACHER_SUBJECTS];
                            if (Array.isArray(teacherSubjects)) {
                                subject = teacherSubjects[Math.floor(Math.random() * teacherSubjects.length)];
                            } else {
                                subject = teacherSubjects as string;
                            }

                            const assigned = assignPeriod(fullTimetable[teacherId], day, slot.time, subject, className);
                            if (assigned) {
                                teacherAssignments[teacherId].push({ day, time: slot.time, class: className, subject });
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
                            allClasses.forEach(cls => {
                                if (!masterTimetableResult[cls.name]) masterTimetableResult[cls.name] = {};
                                if (cls.section && !masterTimetableResult[cls.name][cls.section]) masterTimetableResult[cls.name][cls.section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };
                                if (cls.section && !masterTimetableResult[cls.name][cls.section][day]) masterTimetableResult[cls.name][cls.section][day] = {};
                                if (cls.section) masterTimetableResult[cls.name][cls.section][day][row.time] = { subject: row[day].subject, isBreak: true };
                            })
                        }
                    });
                });
            }
        });

        allClasses.forEach(cls => {
            if (!masterTimetableResult[cls.name]) masterTimetableResult[cls.name] = {};
            if (cls.section && !masterTimetableResult[cls.name][cls.section]) masterTimetableResult[cls.name][cls.section] = { mon: {}, tue: {}, wed: {}, thu: {}, fri: {} };

            DAYS_OF_WEEK.forEach(day => {
                if (cls.section && !masterTimetableResult[cls.name][cls.section][day]) masterTimetableResult[cls.name][cls.section][day] = {};
                timeSlots.forEach(slot => {
                    if(cls.section && !slot.isBreak && !masterTimetableResult[cls.name][cls.section][day][slot.time]){
                        masterTimetableResult[cls.name][cls.section][day][slot.time] = { subject: 'Free' }
                    }
                })
            })
        })
        setMasterTimetable(masterTimetableResult);
    }, [allClasses]);

    const classTimetable: ClassTimetable | null = useMemo(() => {
        const selectedClass = allClasses.find(c => c.id === selectedClassId);
        return selectedClass ? masterTimetable[selectedClass.name] : null;
    }, [selectedClassId, masterTimetable, allClasses]);
    
    const sections = useMemo(() => {
        return classTimetable ? Object.keys(classTimetable).sort() : [];
    }, [classTimetable]);

    const availableAssignments = useMemo(() => {
        if (!dialogInfo) return [];
        const { day, time } = dialogInfo;
        const busyTeachers = new Set<string>();

        Object.values(masterTimetable).forEach(classData => {
            Object.values(classData).forEach(sectionData => {
                const session = sectionData[day]?.[time];
                if (session?.teacher) {
                    busyTeachers.add(session.teacher);
                }
            });
        });

        const currentTeacher = masterTimetable[dialogInfo.className]?.[dialogInfo.section]?.[day]?.[time]?.teacher;
        const availableTeachers = ALL_TEACHERS.filter(teacher => !busyTeachers.has(teacher) || teacher === currentTeacher);

        const assignments: { value: string, label: string }[] = [];
        availableTeachers.forEach(teacher => {
            const subjects = TEACHER_SUBJECTS[teacher];
            if (Array.isArray(subjects)) {
                subjects.forEach(subject => {
                    assignments.push({ value: `${teacher}__${subject}`, label: `${teacher} - ${subject}` });
                });
            } else {
                assignments.push({ value: `${teacher}__${subjects}`, label: `${teacher} - ${subjects}` });
            }
        });
        return assignments;
    }, [dialogInfo, masterTimetable]);
    
    const handleOpenAssignStaffModal = (day: (typeof DAYS_OF_WEEK)[number], time: string, className: string, section: string) => {
        setDialogInfo({day, time, className, section});
        setSelectedAssignment(undefined);
        setIsAssignStaffModalOpen(true);
    }
    
    const handleAssignStaff = () => {
        if(!dialogInfo || !selectedAssignment) return;
        
        const {className, section, day, time} = dialogInfo;
        
        const newMasterTimetable = JSON.parse(JSON.stringify(masterTimetable));
        
        const [teacher, subject] = selectedAssignment.split('__');

        newMasterTimetable[className][section][day][time] = { teacher, subject };
        
        setMasterTimetable(newMasterTimetable);
        setIsAssignStaffModalOpen(false);
    }
    
    const classList = useMemo(() => [...new Set(allClasses.map(c => c.name))].sort(), [allClasses]);

    const renderCell = (session: ClassSession | undefined, day: (typeof DAYS_OF_WEEK)[number], time: string, className: string, section: string) => {
        const isFree = !session || session.subject === "Free";
        const colorClass = isFree ? subjectColors['Free'] : (subjectColors[session.subject!] || 'bg-gray-100 text-gray-800');

        const buttonIcon = isFree ? <Plus className="h-4 w-4" /> : <Edit className="h-4 w-4" />;
        const tooltipText = isFree ? "Assign Staff" : "Change Subject";

        return (
             <div className={cn("relative group py-1 border-b last:border-b-0 h-[45px] px-1 rounded-sm flex flex-col justify-center", colorClass)}>
                 <div className="font-semibold text-xs">{section}: {isFree ? "Free" : session.subject}</div>
                 {!isFree && <div className="text-xs">{session.teacher}</div>}
                 
                 <DialogTrigger asChild>
                     <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button 
                                    size="icon" 
                                    variant="default" 
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full opacity-0 group-hover:opacity-100" 
                                    onClick={() => handleOpenAssignStaffModal(day, time, className, section)}
                                >
                                    {buttonIcon}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{tooltipText}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </DialogTrigger>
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
                        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                            <SelectTrigger className="w-full md:w-[250px]">
                                <SelectValue placeholder="Select a class" />
                            </SelectTrigger>
                            <SelectContent>
                                {allClasses.map((cls) => (
                                    <SelectItem key={cls.id} value={cls.id}>
                                        {cls.name}, {cls.section} Section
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
                                  {timeSlots.map((slot, index) => {
                                      const firstSection = sections[0];
                                      if(!classTimetable || !firstSection || !classTimetable[firstSection]?.mon) return null;
                                      
                                      const selectedClassData = allClasses.find(c => c.id === selectedClassId);
                                      if (!selectedClassData) return null;

                                      const isBreak = classTimetable[selectedClassData.section || '']?.mon[slot.time]?.isBreak || false;
                                      const breakName = isBreak && classTimetable[selectedClassData.section || ''].mon[slot.time].subject ? classTimetable[selectedClassData.section || ''].mon[slot.time].subject : '';
                                      
                                      return (
                                           <TableRow key={index} className={cn(isBreak && 'bg-muted/50')}>
                                              <TableCell className="font-medium whitespace-nowrap align-middle">
                                                <div className="font-bold">{formatTime12Hour(slot.time)}</div>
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
                                                            [selectedClassData.section || ''].map(section => (
                                                                <div key={`${section}-${day}`} className="">
                                                                    {renderCell(classTimetable[section]?.[day]?.[slot.time], day, slot.time, selectedClassData.name || '', section)}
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
                <DialogDescription>
                    Assign or change the teacher for {dialogInfo?.className} {dialogInfo?.section} on {dialogInfo && DAY_HEADERS[DAYS_OF_WEEK.indexOf(dialogInfo.day)]} at {dialogInfo && formatTime12Hour(dialogInfo.time)}.
                </DialogDescription>
            </DialogHeader>
            <div className="py-4">
                <RadioGroup value={selectedAssignment} onValueChange={setSelectedAssignment}>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {availableAssignments.length > 0 ? availableAssignments.map(assignment => (
                             <div key={assignment.value} className="flex items-center space-x-2 border p-3 rounded-md">
                                <RadioGroupItem value={assignment.value} id={assignment.value} />
                                <Label htmlFor={assignment.value} className="flex-grow">{assignment.label}</Label>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground text-center py-4">No teachers are available for this time slot.</p>
                        )}
                         <div className="flex items-center space-x-2 border p-3 rounded-md">
                            <RadioGroupItem value="Free__Free" id="free-period" />
                            <Label htmlFor="free-period" className="flex-grow">Set as Free Period</Label>
                        </div>
                    </div>
                </RadioGroup>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsAssignStaffModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAssignStaff} disabled={!selectedAssignment}>Assign</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    );
}
