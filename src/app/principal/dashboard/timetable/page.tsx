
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
import { getMasterTimetable } from "@/lib/mock-data";
import type { MasterTimetable, ClassTimetable, ClassSession } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL_CLASSES = [
    "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"
];
const DAYS_OF_WEEK = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const DAY_HEADERS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function PrincipalTimetablePage() {
    const [selectedClass, setSelectedClass] = useState<string | undefined>(ALL_CLASSES[0]);
    
    const masterTimetable: MasterTimetable = useMemo(() => getMasterTimetable(), []);
    
    const classTimetable: ClassTimetable | null = useMemo(() => {
        return selectedClass ? masterTimetable[selectedClass] : null;
    }, [selectedClass, masterTimetable]);
    
    const timeSlots = useMemo(() => {
        if (!classTimetable) return [];
        // Assuming all sections have the same time slots, get them from the first section
        const firstSectionKey = Object.keys(classTimetable)[0];
        if (!firstSectionKey || !classTimetable[firstSectionKey]) return [];
        const firstDayKey = Object.keys(classTimetable[firstSectionKey])[0] as keyof typeof classTimetable[typeof firstSectionKey];
        if (!firstDayKey || !classTimetable[firstSectionKey][firstDayKey]) return [];
        
        const allTimes = Object.keys(classTimetable[firstSectionKey][firstDayKey]);
        
        // Custom sort for school day times
        return allTimes.sort((a, b) => {
            const [timeA] = a.split(' ');
            const [timeB] = b.split(' ');
            const [hoursA, minutesA] = timeA.split(':').map(Number);
            const [hoursB, minutesB] = timeB.split(':').map(Number);

            // Convert to 24-hour format for comparison
            const totalMinutesA = (hoursA % 12 + (a.includes('PM') && hoursA !== 12 ? 12 : 0)) * 60 + minutesA;
            const totalMinutesB = (hoursB % 12 + (b.includes('PM') && hoursB !== 12 ? 12 : 0)) * 60 + minutesB;
            
            // A special case for 12 PM (noon)
            const finalMinutesA = hoursA === 12 && a.includes('PM') ? (12 * 60 + minutesA) : totalMinutesA;
            const finalMinutesB = hoursB === 12 && b.includes('PM') ? (12 * 60 + minutesB) : totalMinutesB;

            return finalMinutesA - finalMinutesB;
        });
    }, [classTimetable]);


    const sections = useMemo(() => {
        return classTimetable ? Object.keys(classTimetable).sort() : [];
    }, [classTimetable]);


    const renderCell = (session: ClassSession | undefined, section: string, isBreak: boolean) => {
        if (isBreak) return null;

        if (!session || !session.subject) {
            return (
                <div className="py-2 border-b last:border-b-0 h-[45px] flex items-center">
                    <span className="font-semibold text-xs text-muted-foreground">{section}: Free</span>
                </div>
            )
        }
        
        return (
            <div className="py-2 border-b last:border-b-0 h-[45px]">
                 <div className="font-semibold text-xs">{section}: {session.subject}</div>
                 <div className="text-xs text-muted-foreground">{session.teacher}</div>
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
                                      <TableHead className="font-bold w-[120px] align-middle">Time</TableHead>
                                      {DAY_HEADERS.map(day => <TableHead key={day} className="font-bold">{day}</TableHead>)}
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                  {timeSlots.map((time, index) => {
                                      const firstSection = sections[0];
                                      if(!classTimetable[firstSection]?.mon) return null;
                                      
                                      const isBreak = classTimetable[firstSection]?.mon[time]?.isBreak || false;
                                      const breakName = isBreak ? classTimetable[firstSection].mon[time].subject : '';
                                      
                                      return (
                                           <TableRow key={index} className={cn(isBreak && 'bg-muted/50')}>
                                              <TableCell className="font-medium whitespace-nowrap align-middle">
                                                <div className="font-bold">{time}</div>
                                                {isBreak && (
                                                    <div className="text-sm text-muted-foreground font-semibold pt-1">
                                                        {breakName}
                                                    </div>
                                                )}
                                              </TableCell>
                                              {DAYS_OF_WEEK.map(day => (
                                                  <TableCell key={day} className="p-0 align-top">
                                                     <div className="flex flex-col">
                                                          {isBreak ? (
                                                            <div className="p-4 h-full">&nbsp;</div>
                                                          ) : (
                                                            sections.map(section => (
                                                                <div key={`${section}-${day}`} className="px-2">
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
