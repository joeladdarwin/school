import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminDashboardPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to the admin dashboard. Select a category from the sidebar to manage the website content.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>Use the navigation on the left to edit pages, add events, and manage your site's content.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
