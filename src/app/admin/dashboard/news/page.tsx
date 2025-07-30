import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AdminNewsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold font-headline">Manage News & Events</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new events to be displayed on the public news page.
                </p>
            </div>
            
            <Card className="max-w-2xl">
                <CardHeader>
                    <CardTitle>Add New Event</CardTitle>
                    <CardDescription>Fill out the form below to add a new event to the News & Events page.</CardDescription>
                </CardHeader>
                <CardContent>
                    <EventForm />
                </CardContent>
            </Card>
        </div>
    );
}
