
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import { getClasses, getStaffDirectory } from "@/lib/actions";
import type { StaffMember } from "@/lib/types";

export default async function PrincipalDashboardPage() {
    const [allClasses, allStaff] = await Promise.all([getClasses(), getStaffDirectory()]);

    const totalStudents = allClasses.reduce((acc, currentClass) => acc + (currentClass.students?.length || 0), 0);
    
    const roleCounts = allStaff.reduce((acc, staff) => {
        const role = staff.role || 'Unassigned';
        acc[role] = (acc[role] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const totalTeachers = roleCounts['Teacher'] || 0;
    
    // Filter out the Teacher role to avoid duplication and sort the rest
    const otherStaffRoles = Object.entries(roleCounts)
        .filter(([role]) => role !== 'Teacher')
        .sort(([a], [b]) => a.localeCompare(b));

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
                        Students
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{totalStudents}</div>
                        <p className="text-xs text-muted-foreground">
                            Total Students
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Present: {totalStudents}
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
                        <div className="text-4xl font-bold">{totalTeachers}</div>
                         <p className="text-xs text-muted-foreground">
                            Total Teachers
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Present: {totalTeachers}
                        </p>
                    </CardContent>
                </Card>
                {otherStaffRoles.map(([role, count]) => (
                    <Card key={role}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{role}</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold">{count}</div>
                             <p className="text-xs text-muted-foreground">
                                Total {role}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Present: {count}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
