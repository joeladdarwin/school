
'use client';

import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";

export default function AdminNewsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage News & Events</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new events or manage existing ones.
                </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12">
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Event</CardTitle>
                        <CardDescription>Fill out the form below to add a new event to the News & Events page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EventForm />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Existing Events</CardTitle>
                        <CardDescription>Edit or delete previously created events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ExistingEventsList />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
