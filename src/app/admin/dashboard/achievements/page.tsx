
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AdminAchievementsPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Manage Achievements</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Here you can add, edit, or remove achievements to be displayed on the public achievements page.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>The ability to manage achievements is currently under construction.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
