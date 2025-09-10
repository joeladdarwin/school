
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileCheck, Users } from "lucide-react";
import { getApplicants } from "@/lib/actions";

export default async function ManagerDashboardPage() {
    const allApplicants = await getApplicants();
    const applicantsToEnrollCount = allApplicants.filter(a => a.status === 'FeePaid').length;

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
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        You have <span className="font-bold text-primary">{applicantsToEnrollCount}</span> new applicant(s) ready for enrollment.
                    </p>
                    <div className="flex gap-4">
                        <Button asChild>
                            <Link href="/manager/dashboard/manage-staff">
                                <Users className="mr-2 h-4 w-4" />
                                Manage Staff
                            </Link>
                        </Button>
                        <Button asChild disabled={applicantsToEnrollCount === 0}>
                            <Link href="/manager/dashboard/manage-applicants">
                                <FileCheck className="mr-2 h-4 w-4" />
                                Manage Applicants
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
