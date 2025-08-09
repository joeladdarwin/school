
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminSettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Site Settings</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage general settings for the website.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>Site-wide settings and options will be managed here.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
