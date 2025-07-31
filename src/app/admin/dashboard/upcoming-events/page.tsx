
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UpcomingEventsList } from "@/components/admin/upcoming-events-list";

export default function AdminUpcomingEventsPage() {
    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Events</CardTitle>
                    <CardDescription>A list of all scheduled future events.</CardDescription>
                </CardHeader>
                <CardContent>
                    <UpcomingEventsList />
                </CardContent>
            </Card>
        </div>
    );
}
