
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';

const ALL_CLASSES = [
    "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"
];

export default function ConfigureTimetablePage() {
    const { toast } = useToast();

    // Mock initial state for the form
    const [schoolStartTime, setSchoolStartTime] = useState('09:00');
    const [schoolEndTime, setSchoolEndTime] = useState('16:15');
    const [periodDuration, setPeriodDuration] = useState('45');
    const [shortBreakDuration, setShortBreakDuration] = useState('15');
    const [lunchBreakDuration, setLunchBreakDuration] = useState('30');
    
    // State for special classes
    const [specialClassStandard, setSpecialClassStandard] = useState('');
    const [specialClassDay, setSpecialClassDay] = useState('');
    const [specialClassStartTime, setSpecialClassStartTime] = useState('');
    const [specialClassEndTime, setSpecialClassEndTime] = useState('');


    const handleSave = () => {
        // In a real application, you would save these settings to a database or configuration file.
        console.log({
            schoolStartTime,
            schoolEndTime,
            periodDuration,
            shortBreakDuration,
            lunchBreakDuration,
            specialClass: {
                standard: specialClassStandard,
                day: specialClassDay,
                startTime: specialClassStartTime,
                endTime: specialClassEndTime,
            }
        });

        toast({
            title: "Settings Saved",
            description: "The timetable structure has been updated successfully.",
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Configure Timetable Structure</h1>
                <p className="mt-1 text-muted-foreground">
                    Define the core timing and structure for the school's daily schedule.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                 <Card>
                    <CardHeader>
                        <CardTitle>School Timings</CardTitle>
                        <CardDescription>Set the official start and end times for the school day.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                           <Label htmlFor="school-start-time">School Start Time</Label>
                           <Input id="school-start-time" type="time" value={schoolStartTime} onChange={(e) => setSchoolStartTime(e.target.value)} />
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="school-end-time">School End Time</Label>
                           <Input id="school-end-time" type="time" value={schoolEndTime} onChange={(e) => setSchoolEndTime(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <CardTitle>Period & Break Durations</CardTitle>
                        <CardDescription>Define the length of teaching periods and breaks in minutes.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                           <Label htmlFor="period-duration">Standard Period Duration (minutes)</Label>
                           <Input id="period-duration" type="number" value={periodDuration} onChange={(e) => setPeriodDuration(e.target.value)} />
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="short-break-duration">Short Break Duration (minutes)</Label>
                           <Input id="short-break-duration" type="number" value={shortBreakDuration} onChange={(e) => setShortBreakDuration(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="lunch-break-duration">Lunch Break Duration (minutes)</Label>
                           <Input id="lunch-break-duration" type="number" value={lunchBreakDuration} onChange={(e) => setLunchBreakDuration(e.target.value)} />
                        </div>
                    </CardContent>
                </Card>
                
                 <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Special Classes</CardTitle>
                        <CardDescription>Configure special classes that occur outside the standard timetable for specific grades.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div className="space-y-2">
                           <Label htmlFor="special-class-std">Standard</Label>
                            <Select value={specialClassStandard} onValueChange={setSpecialClassStandard}>
                                <SelectTrigger id="special-class-std">
                                    <SelectValue placeholder="Select Standard" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ALL_CLASSES.map(cls => <SelectItem key={cls} value={cls}>{cls}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="special-class-day">Day of Week</Label>
                            <Select value={specialClassDay} onValueChange={setSpecialClassDay}>
                                <SelectTrigger id="special-class-day">
                                    <SelectValue placeholder="Select Day" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="monday">Monday</SelectItem>
                                    <SelectItem value="tuesday">Tuesday</SelectItem>
                                    <SelectItem value="wednesday">Wednesday</SelectItem>
                                    <SelectItem value="thursday">Thursday</SelectItem>
                                    <SelectItem value="friday">Friday</SelectItem>
                                    <SelectItem value="saturday">Saturday</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="special-class-start">Start Time</Label>
                           <Input id="special-class-start" type="time" value={specialClassStartTime} onChange={e => setSpecialClassStartTime(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="special-class-end">End Time</Label>
                           <Input id="special-class-end" type="time" value={specialClassEndTime} onChange={e => setSpecialClassEndTime(e.target.value)} />
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button variant="outline">Add Special Class</Button>
                    </CardFooter>
                </Card>

            </div>
            
            <div className="flex justify-end mt-8">
                <Button onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save All Configurations
                </Button>
            </div>
        </div>
    );
}
