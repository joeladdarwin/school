
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import type { TeacherClass } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnnouncementsPage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>();
    const [teacherClasses, setTeacherClasses] = useState<TeacherClass[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const teacher = await getLoggedInTeacher();
            if (teacher) {
                const classes = await getClassSubjects(teacher.id);
                setTeacherClasses(classes);
                if (classes.length > 0) {
                    setSelectedClassId(classes[0].id);
                }
            }
            setIsLoading(false);
        };
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Announcements</h1>
                <p className="mt-1 text-muted-foreground">
                    Post announcements and homework for your classes.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Create New Announcement</CardTitle>
                    <CardDescription>
                        This announcement will be visible to students and parents of the selected class.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="class">Class</Label>
                            {isLoading ? (
                                <Skeleton className="h-10 w-full" />
                            ) : (
                                <Select value={selectedClassId} onValueChange={setSelectedClassId} disabled={teacherClasses.length === 0}>
                                    <SelectTrigger id="class">
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {teacherClasses.map((c) => (
                                            <SelectItem key={c.id} value={c.id}>
                                                {c.name} - {c.subject}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="title">Title / Subject</Label>
                            <Input id="title" placeholder="e.g., Homework for Chapter 5" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="announcement">Message</Label>
                        <Textarea id="announcement" rows={6} placeholder="Type your announcement or homework details here..." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="attachment">Attach File (Optional)</Label>
                        <Input id="attachment" type="file" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Post Announcement</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
