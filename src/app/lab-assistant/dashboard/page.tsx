
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FlaskConical, CalendarClock, ShieldCheck, Microscope, Wrench, FileText } from 'lucide-react';
import Link from 'next/link';

const dashboardCards = [
    { title: "Inventory", description: "Manage lab equipment and supplies.", icon: FlaskConical, href: "/lab-assistant/dashboard/inventory" },
    { title: "Booking Schedule", description: "View lab booking schedules.", icon: CalendarClock, href: "/lab-assistant/dashboard/booking" },
    { title: "Safety & Incidents", description: "Access checklists and report incidents.", icon: ShieldCheck, href: "/lab-assistant/dashboard/safety" },
    { title: "Student Activity", description: "Track student attendance and activity.", icon: Microscope, href: "/lab-assistant/dashboard/student-activity" },
    { title: "Maintenance", description: "Submit maintenance requests.", icon: Wrench, href: "/lab-assistant/dashboard/maintenance" },
    { title: "Documentation", description: "Log experiments and records.", icon: FileText, href: "/lab-assistant/dashboard/documentation" },
];

export default function LabAssistantDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Lab Assistant Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to the lab management dashboard.
                </p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {dashboardCards.map((card) => (
                   <Link href={card.href} key={card.href}>
                     <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                            <card.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-xs text-muted-foreground">{card.description}</p>
                        </CardContent>
                    </Card>
                   </Link>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>Use the navigation on the left to manage lab inventory, schedules, and safety protocols.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
