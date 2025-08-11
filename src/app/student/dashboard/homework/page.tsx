
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { format, startOfToday, subDays } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { BookOpen } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Homework = {
    id: string;
    subject: string;
    details: string;
    assignedDate: Date;
};

// Mock data - in a real app this would come from an API
const mockHomework: Homework[] = [
    { id: 'hw-1', subject: 'Maths', details: 'Complete exercises 5.1 and 5.2 from the textbook. Due tomorrow.', assignedDate: startOfToday() },
    { id: 'hw-2', subject: 'Physics', details: 'Read Chapter 3 on Laws of Motion and write a summary.', assignedDate: startOfToday() },
    { id: 'hw-3', subject: 'English', details: 'Write a 500-word essay on "My Favorite Holiday".', assignedDate: subDays(startOfToday(), 1) },
    { id: 'hw-4', subject: 'Chemistry', details: 'Memorize the first 20 elements of the periodic table.', assignedDate: subDays(startOfToday(), 1) },
    { id: 'hw-5', subject: 'Social', details: 'Prepare for the upcoming test on the Mughal Empire.', assignedDate: subDays(startOfToday(), 2) },
    { id: 'hw-6', subject: 'Computer Sci', details: 'Write a basic "Hello World" program in Python.', assignedDate: subDays(startOfToday(), 3) },
];

export default function HomeworkPage() {
    const groupedHomework = useMemo(() => {
        return mockHomework.reduce((acc, hw) => {
            const dateStr = format(hw.assignedDate, 'PPP');
            if (!acc[dateStr]) {
                acc[dateStr] = [];
            }
            acc[dateStr].push(hw);
            return acc;
        }, {} as Record<string, Homework[]>);
    }, []);

    const sortedDates = useMemo(() => Object.keys(groupedHomework).sort((a, b) => new Date(b).getTime() - new Date(a).getTime()), [groupedHomework]);
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Daily Homework</h1>
                <p className="mt-1 text-muted-foreground">
                    A list of all your homework assignments, organized by date.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Assignments</CardTitle>
                    <CardDescription>Click on a date to view the homework assigned on that day.</CardDescription>
                </CardHeader>
                <CardContent>
                    {sortedDates.length > 0 ? (
                        <Accordion type="single" defaultValue={sortedDates[0]} collapsible className="w-full">
                            {sortedDates.map(date => (
                                <AccordionItem key={date} value={date}>
                                    <AccordionTrigger className="text-lg font-semibold">
                                        {date} {date === format(startOfToday(), 'PPP') && <Badge className="ml-2">Today</Badge>}
                                    </AccordionTrigger>
                                    <AccordionContent className="space-y-4 pt-2">
                                        {groupedHomework[date].map(hw => (
                                            <div key={hw.id} className="p-4 bg-muted/50 rounded-lg">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <BookOpen className="h-5 w-5 text-primary" />
                                                    <h3 className="font-semibold">{hw.subject}</h3>
                                                </div>
                                                <p className="text-muted-foreground text-sm pl-8">{hw.details}</p>
                                            </div>
                                        ))}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <p className="text-center text-muted-foreground py-12">No homework found.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
