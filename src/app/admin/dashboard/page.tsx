import { EventForm } from "@/components/admin/event-form";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminDashboardPage() {
    return (
        <div className="container py-12 md:py-24">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">Admin Dashboard</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Welcome to the admin dashboard. Here you can manage the website content.
                </p>
            </div>
            
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Add New Event</CardTitle>
                    <CardDescription>Fill out the form below to add a new event to the News & Events page.</CardDescription>
                </CardHeader>
                <EventForm />
            </Card>
        </div>
    );
}
