
'use client';

import { useState } from "react";
import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import type { Event } from "@/lib/types";

export default function AdminNewsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);

    const handleAddClick = () => {
        setEditingEvent(null);
        setIsModalOpen(true);
    };
    
    const handleEditClick = (event: Event) => {
        setEditingEvent(event);
        setIsModalOpen(true);
    };

    const handleFormSuccess = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Add New Event</CardTitle>
                            <CardDescription>Use the form below to create a new event.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <EventForm onEventAdded={handleFormSuccess} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Existing Events</CardTitle>
                                <CardDescription>Edit or delete previously created events.</CardDescription>
                            </div>
                            <Button onClick={handleAddClick}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add Event
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <ExistingEventsList onEdit={handleEditClick} />
                        </CardContent>
                    </Card>
                </div>

                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingEvent ? 'Edit Event' : 'Add New Event'}</DialogTitle>
                    </DialogHeader>
                    <EventForm
                        onEventAdded={handleFormSuccess}
                        eventToEdit={editingEvent}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
