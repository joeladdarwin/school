
'use client';

import { useState, useTransition } from "react";
import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import type { Event } from "@/lib/types";
import { UpcomingEventsList } from "@/components/admin/upcoming-events-list";

export default function AdminNewsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);
    const [, startTransition] = useTransition();

    const handleAddClick = () => {
        setEditingEvent(null);
        setIsModalOpen(true);
    };
    
    const handleEditClick = (event: Event) => {
        setEditingEvent(event);
        setIsModalOpen(true);
    };

    // This function will be called by child components to trigger a re-render
    const handleRefresh = () => {
        startTransition(() => {
            // A no-op state update to trigger a re-render of this component and its children
        });
    };

    const handleFormSuccess = () => {
        setIsModalOpen(false);
        handleRefresh();
    };

    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <div className="space-y-8">
                     <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold font-headline">Manage News & Events</h1>
                            <p className="mt-1 text-muted-foreground">
                                Add, edit, or delete events.
                            </p>
                        </div>
                         <Button onClick={handleAddClick} className="w-full md:w-auto">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Event
                        </Button>
                    </div>

                    <Card>
                        <CardHeader>
                           <div>
                             <CardTitle>Upcoming Events</CardTitle>
                             <CardDescription>A list of events scheduled for the future.</CardDescription>
                           </div>
                        </CardHeader>
                        <CardContent>
                            <UpcomingEventsList onEdit={handleEditClick} onRefresh={handleRefresh} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                           <div>
                             <CardTitle>All Events</CardTitle>
                             <CardDescription>Edit or delete any event, including past ones.</CardDescription>
                           </div>
                        </CardHeader>
                        <CardContent>
                            <ExistingEventsList onEdit={handleEditClick} onRefresh={handleRefresh} />
                        </CardContent>
                    </Card>
                </div>

                <DialogContent className="max-h-[90vh] overflow-y-auto">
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
