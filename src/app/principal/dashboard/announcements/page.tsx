
"use client";

import { useState, useActionState, useEffect, useRef } from 'react';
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
import { useFormStatus } from 'react-dom';
import { addAnnouncementAction } from '@/lib/actions';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Posting...' : 'Post Announcement'}
        </Button>
    )
}

export default function PrincipalAnnouncementsPage() {
    const [state, formAction] = useActionState(addAnnouncementAction, { message: null, errors: {} });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const [showExpiration, setShowExpiration] = useState(false);

    useEffect(() => {
        if(state.message) {
            if(state.errors && Object.keys(state.errors).length > 0) {
                 toast({ title: 'Error', description: state.message, variant: 'destructive' });
            } else {
                 toast({ title: 'Success!', description: state.message });
                 formRef.current?.reset();
                 setShowExpiration(false);
            }
        }
    }, [state, toast]);


    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">School-Wide Announcements</h1>
                <p className="mt-1 text-muted-foreground">
                    Post announcements for the entire school or specific groups.
                </p>
            </div>

            <Card>
                <form action={formAction} ref={formRef}>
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
                                <Input id="title" name="title" placeholder="e.g., School Reopening Date" />
                                {state?.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(', ')}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="target">Audience</Label>
                                <Select name="target" defaultValue="Everyone">
                                    <SelectTrigger id="target">
                                        <SelectValue placeholder="Select an audience" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Everyone">Everyone</SelectItem>
                                        <SelectItem value="Teachers Only">Teachers Only</SelectItem>
                                        <SelectItem value="Parents Only">Parents Only</SelectItem>
                                    </SelectContent>
                                </Select>
                                {state?.errors?.target && <p className="text-sm text-destructive">{state.errors.target.join(', ')}</p>}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" name="message" rows={6} placeholder="Type your announcement here..." />
                             {state?.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(', ')}</p>}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox 
                                    id="set-expiration" 
                                    name="setExpiration"
                                    checked={showExpiration} 
                                    onCheckedChange={(checked) => setShowExpiration(checked as boolean)}
                                />
                                <Label htmlFor="set-expiration">Set Expiration Date</Label>
                            </div>
                            <div className={cn("space-y-2 transition-all duration-300", showExpiration ? "opacity-100 max-h-40" : "opacity-0 max-h-0 overflow-hidden")}>
                                <Label htmlFor="expiresAt">Expires On</Label>
                                <Input id="expiresAt" name="expiresAt" type="datetime-local" />
                                {state?.errors?.expiresAt && <p className="text-sm text-destructive">{state.errors.expiresAt.join(', ')}</p>}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                       <SubmitButton />
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
