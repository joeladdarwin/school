
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Users, ClipboardList, Calendar, Shield, Trophy, Activity } from 'lucide-react';
import Link from 'next/link';

const dashboardCards = [
    { title: "Team Management", description: "Manage team rosters and player information.", icon: Users, href: "/sports-coach/dashboard/team-management" },
    { title: "Practice Schedules", description: "Plan and view practice sessions.", icon: Calendar, href: "/sports-coach/dashboard/practice-schedules" },
    { title: "Event Planning", description: "Organize matches and sports events.", icon: Trophy, href: "/sports-coach/dashboard/event-planning" },
    { title: "Fitness Tracking", description: "Monitor and record student fitness data.", icon: Activity, href: "/sports-coach/dashboard/fitness-tracking" },
    { title: "Equipment Inventory", description: "Track all sports equipment.", icon: ClipboardList, href: "/sports-coach/dashboard/equipment-inventory" },
    { title: "Injury Reports", description: "Log and manage student injuries.", icon: Shield, href: "/sports-coach/dashboard/injury-reports" },
];

export default function SportsCoachDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Sports Coach Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome! Manage your teams, schedules, and track student progress.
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
                    <CardDescription>Use the navigation on the left to get started.</CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
