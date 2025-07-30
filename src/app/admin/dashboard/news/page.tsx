'use client';

import { useState } from "react";
import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";

export default function AdminNewsPage() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage News & Events</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new events or manage existing ones.
                </p>
            </div>
            
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Event</CardTitle>
                        <CardDescription>Use the form below to create a new event.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <EventForm />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Existing Events</CardTitle>
                            <CardDescription>Edit or delete previously created events.</CardDescription>
                        </div>
                        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                            <DialogTrigger asChild>
                                <Button>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add Event
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Add New Event</DialogTitle>
                                </DialogHeader>
                                <EventForm onEventAdded={() => setIsAddModalOpen(false)} />
                            </DialogContent>
                        </Dialog>
                    </CardHeader>
                    <CardContent>
                        <ExistingEventsList />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}