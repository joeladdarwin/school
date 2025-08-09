
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminConfigurationPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Configuration</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage site-wide settings and configurations.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>
                        Configuration options will be available here in the future.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
