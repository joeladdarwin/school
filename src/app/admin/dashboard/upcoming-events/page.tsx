
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UpcomingEventsList } from "@/components/admin/upcoming-events-list";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EventForm } from "@/components/shared/event-form";
import type { Event } from "@/lib/types";

export default function AdminUpcomingEventsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleFormSuccess = () => {
        setIsModalOpen(false);
        setRefreshKey(prev => prev + 1); // Trigger a refresh
    };

    return (
        <div className="space-y-8">
             <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Upcoming Events</CardTitle>
                            <CardDescription>A list of all scheduled future events, grouped by month.</CardDescription>
                        </div>
                         <Button onClick={() => setIsModalOpen(true)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Event
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <UpcomingEventsList refreshKey={refreshKey} />
                    </CardContent>
                </Card>

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Event</DialogTitle>
                    </DialogHeader>
                    <EventForm
                        onEventAdded={handleFormSuccess}
                        eventToEdit={null}
                        showImageFields={false}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
