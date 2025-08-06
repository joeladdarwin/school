
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { mockTeacherClasses } from "@/lib/mock-data";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';

export default function AnnouncementsPage() {
    const [selectedClassId, setSelectedClassId] = useState<string | undefined>(mockTeacherClasses[0]?.id);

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
                            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger id="class">
                                    <SelectValue placeholder="Select a class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {mockTeacherClasses.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.name} - {c.subject}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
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
