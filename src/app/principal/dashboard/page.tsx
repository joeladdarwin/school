
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Users, UserCheck } from "lucide-react";
import { getClasses, getStaffDirectory } from "@/lib/actions";

export default async function PrincipalDashboardPage() {
    const [allClasses, allStaff] = await Promise.all([getClasses(), getStaffDirectory()]);

    const totalStudents = allClasses.reduce((acc, currentClass) => acc + (currentClass.students?.length || 0), 0);
    const totalTeachers = allStaff.filter(s => s.role === 'Teacher').length;
    // Mock data for present teachers until a real leave system is implemented
    const presentTeachers = totalTeachers > 3 ? totalTeachers - 3 : totalTeachers;

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Principal Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to your dashboard. Oversee school operations and manage staff requests.
                </p>
            </div>
            
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                        Total Students
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalStudents}</div>
                        <p className="text-xs text-muted-foreground">
                        Across all classes
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                        Teachers
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalTeachers}</div>
                        <p className="text-xs text-muted-foreground">
                        Total staff with teacher role
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Present Teachers</CardTitle>
                        <UserCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{presentTeachers}</div>
                        <p className="text-xs text-muted-foreground">
                        Based on current estimates
                        </p>
                    </CardContent>
                </Card>
            </div>

             <Card>
                <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>Use the navigation on the left to manage leave requests and oversee other school activities.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
