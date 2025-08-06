
"use client";

import { useState } from 'react';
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

export default function PrincipalAnnouncementsPage() {
    const [audience, setAudience] = useState<string>('all');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">School-Wide Announcements</h1>
                <p className="mt-1 text-muted-foreground">
                    Post announcements for the entire school or specific groups.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Create New Announcement</CardTitle>
                    <CardDescription>
                        This will be displayed prominently. Use it for important information.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title / Subject</Label>
                            <Input id="title" placeholder="e.g., School Reopening Date" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="audience">Audience</Label>
                            <Select value={audience} onValueChange={setAudience}>
                                <SelectTrigger id="audience">
                                    <SelectValue placeholder="Select an audience" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Everyone</SelectItem>
                                    <SelectItem value="teachers">Teachers Only</SelectItem>
                                    <SelectItem value="parents">Parents Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="announcement">Message</Label>
                        <Textarea id="announcement" rows={6} placeholder="Type your announcement here..." />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Post Announcement</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
