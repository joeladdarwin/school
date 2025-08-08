
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ManagerDashboardPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Manager Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to the manager dashboard. Use the sidebar to manage teachers and students.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>Use the navigation on the left to add new teachers or enroll new students into classes.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
