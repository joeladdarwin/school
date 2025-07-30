
'use client';

import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExistingEventsList } from "@/components/admin/existing-events-list";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AdminNewsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage News & Events</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new events or manage existing ones using the sections below.
                </p>
            </div>
            
             <Accordion type="multiple" defaultValue={["add-event"]} className="w-full space-y-4">
                <AccordionItem value="add-event" className="border rounded-lg">
                    <AccordionTrigger className="p-6 hover:no-underline">
                        <div className="text-left">
                            <h2 className="text-lg font-semibold">Add New Event</h2>
                            <p className="text-sm text-muted-foreground">Fill out the form to add a new event to the News & Events page.</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <EventForm />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="manage-events" className="border rounded-lg">
                     <AccordionTrigger className="p-6 hover:no-underline">
                        <div className="text-left">
                            <h2 className="text-lg font-semibold">Manage Existing Events</h2>
                            <p className="text-sm text-muted-foreground">Edit or delete previously created events.</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                        <ExistingEventsList />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
