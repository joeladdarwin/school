
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AdminThemesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Themes</h1>
                <p className="mt-1 text-muted-foreground">
                    Customize the look and feel of your website.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Theme Options</CardTitle>
                    <CardDescription>
                        Select a theme to change the color scheme and overall appearance of your public-facing website.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Theme selection options will be available here in a future update.</p>
                </CardContent>
            </Card>
        </div>
    );
}
