
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const timetableData = [
    { time: '09:00 - 09:45', mon: 'Physics - XII A', tue: 'Free Period', wed: 'Physics - XII A', thu: 'Free Period', fri: 'Physics - XII A' },
    { time: '09:45 - 10:30', mon: 'Free Period', tue: 'Physics - XI B', wed: 'Free Period', thu: 'Physics - XI B', fri: 'Free Period' },
    { time: '10:30 - 10:40', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '10:40 - 11:25', mon: 'Physics - XI B', tue: 'Physics - XII A', wed: 'Physics - XI B', thu: 'Physics - XII A', fri: 'Physics - XI B' },
    { time: '11:25 - 12:10', mon: 'Science - IX C', tue: 'Free Period', wed: 'Science - IX C', thu: 'Free Period', fri: 'Correction Work' },
    { time: '12:10 - 12:40', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', isBreak: true },
    { time: '12:40 - 01:25', mon: 'Free Period', tue: 'Science - IX C', wed: 'Free Period', thu: 'Science - IX C', fri: 'Free Period' },
    { time: '01:25 - 02:10', mon: 'Correction Work', tue: 'Physics - XII A', wed: 'Correction Work', thu: 'Physics - XI B', fri: 'Physics - XII A' },
    { time: '02:10 - 02:20', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '02:20 - 03:05', mon: 'Free Period', tue: 'Free Period', wed: 'Free Period', thu: 'Free Period', fri: 'Free Period' },
    { time: '03:05 - 03:50', mon: 'Free Period', tue: 'Free Period', wed: 'Free Period', thu: 'Free Period', fri: 'Free Period' },
];

export default function TeacherDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold font-headline">Teacher Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome to your dashboard. Here is your timetable for the week.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>This Week's Timetable</CardTitle>
                    <CardDescription>An overview of your scheduled classes and breaks for the week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="font-bold">Time</TableHead>
                                    <TableHead className="font-bold">Monday</TableHead>
                                    <TableHead className="font-bold">Tuesday</TableHead>
                                    <TableHead className="font-bold">Wednesday</TableHead>
                                    <TableHead className="font-bold">Thursday</TableHead>
                                    <TableHead className="font-bold">Friday</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {timetableData.map((row, index) => (
                                    <TableRow key={index} className={cn(row.isBreak && 'bg-muted/50')}>
                                        <TableCell className="font-medium whitespace-nowrap">{row.time}</TableCell>
                                        <TableCell className={cn(row.isBreak && 'font-semibold text-muted-foreground')}>{row.mon}</TableCell>
                                        <TableCell className={cn(row.isBreak && 'font-semibold text-muted-foreground')}>{row.tue}</TableCell>
                                        <TableCell className={cn(row.isBreak && 'font-semibold text-muted-foreground')}>{row.wed}</TableCell>
                                        <TableCell className={cn(row.isBreak && 'font-semibold text-muted-foreground')}>{row.thu}</TableCell>
                                        <TableCell className={cn(row.isBreak && 'font-semibold text-muted-foreground')}>{row.fri}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
