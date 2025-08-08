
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
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function PrincipalAnnouncementsPage() {
    const [audience, setAudience] = useState<string>('all');
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const { toast } = useToast();

    const handleSubmit = () => {
        // In a real app, this would send the announcement to a server
        console.log('Posting announcement:', { title, audience, message });
        
        // Reset form
        setTitle('');
        setMessage('');
        setAudience('all');
        
        // Show success toast
        toast({
          title: "Announcement Posted!",
          description: `Your announcement for "${title}" has been successfully posted.`,
        });
    };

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
                            <Input id="title" placeholder="e.g., School Reopening Date" value={title} onChange={(e) => setTitle(e.target.value)} />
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
                        <Textarea id="announcement" rows={6} placeholder="Type your announcement here..." value={message} onChange={(e) => setMessage(e.target.value)} />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleSubmit} disabled={!title || !message}>Post Announcement</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
