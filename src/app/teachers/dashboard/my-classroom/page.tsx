
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function MyClassroomPage() {
    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">My Classroom</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    This is your classroom space. More features will be added here soon.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Under Construction</CardTitle>
                    <CardDescription>This page is currently under development. Check back later for more updates!</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
