
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, FileCheck, UserPlus, Library, ArrowRight } from "lucide-react";
import { getApplicants, getStaffDirectory, getClasses } from "@/lib/actions";

export default async function ManagerDashboardPage() {
    const [allApplicants, allStaff, allClasses] = await Promise.all([
        getApplicants(),
        getStaffDirectory(),
        getClasses()
    ]);
    
    const applicantsToEnrollCount = allApplicants.filter(a => a.status === 'FeePaid').length;
    const staffCount = allStaff.length;
    const classCount = allClasses.length;
    const studentCount = allClasses.reduce((acc, currentClass) => acc + (currentClass.students?.length || 0), 0);

    const dashboardCards = [
        {
            title: "Staff",
            count: staffCount,
            description: "Total staff members",
            icon: Users,
            href: "/manager/dashboard/manage-staff"
        },
        {
            title: "Applicants",
            count: applicantsToEnrollCount,
            description: "New applicants to enroll",
            icon: FileCheck,
            href: "/manager/dashboard/manage-applicants"
        },
        {
            title: "Students",
            count: studentCount,
            description: "Total students enrolled",
            icon: UserPlus,
            href: "/manager/dashboard/manage-students"
        },
        {
            title: "Classes",
            count: classCount,
            description: "Total classes & sections",
            icon: Library,
            href: "/manager/dashboard/manage-class"
        }
    ];

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Manager Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to the manager dashboard. Use the sidebar to manage teachers and students.
                </p>
            </div>
            
            <div>
                <h2 className="text-2xl font-semibold font-headline mb-4">Quick Management</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {dashboardCards.map((card) => (
                        <Card key={card.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                                <card.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{card.count}</div>
                                <p className="text-xs text-muted-foreground">
                                    {card.description}
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button asChild size="sm" variant="outline" className="w-full">
                                    <Link href={card.href}>
                                        Manage <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
