
'use client';

import { useState, useTransition } from "react";
import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import type { Event } from "@/lib/types";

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
                    </div>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                           <div>
                             <CardTitle>Existing Events</CardTitle>
                             <CardDescription>Edit or delete previously created events.</CardDescription>
                           </div>
                           <Button onClick={handleAddClick} className="w-full md:w-auto">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add Event
                            </Button>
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
