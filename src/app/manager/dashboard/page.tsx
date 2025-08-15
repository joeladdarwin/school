
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileCheck } from "lucide-react";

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
                    <CardDescription>Use the navigation on the left to add new teachers or enroll new students into classes. You can also manage new student applications from here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/manager/dashboard/manage-applicants">
                            <FileCheck className="mr-2 h-4 w-4" />
                            Manage Applicants
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
