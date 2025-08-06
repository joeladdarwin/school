
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function TeacherDashboardPage() {
    return (
        <div className="container py-12 md:py-24">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Teacher Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to your dashboard.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Your Space</CardTitle>
                    <CardDescription>This is your personal dashboard. More features will be added soon.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
