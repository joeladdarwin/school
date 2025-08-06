
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const timetableData = [
    { time: '09:00 - 09:45', mon: 'Maths - X D', tue: 'Physics - XII A', wed: 'Maths - X D', thu: 'Physics - XII A', fri: 'English - IX C' },
    { time: '09:45 - 10:30', mon: 'English - IX C', tue: 'Maths - X D', wed: 'English - IX C', thu: 'Maths - X D', fri: 'Physics - XII A' },
    { time: '10:30 - 10:40', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '10:40 - 11:25', mon: 'Physics - XI B', tue: 'English - X C', wed: 'Physics - XI B', thu: 'English - X C', fri: 'Maths - IX D' },
    { time: '11:25 - 12:10', mon: 'Chemistry - XI A', tue: 'Biology - XII C', wed: 'Chemistry - XI A', thu: 'Biology - XII C', fri: 'Chemistry - XI A' },
    { time: '12:10 - 12:40', mon: 'Lunch Break', tue: 'Lunch Break', wed: 'Lunch Break', thu: 'Lunch Break', fri: 'Lunch Break', isBreak: true },
    { time: '12:40 - 01:25', mon: 'Biology - XI C', tue: 'Chemistry - XII B', wed: 'Biology - XI C', thu: 'Chemistry - XII B', fri: 'Biology - XI C' },
    { time: '01:25 - 02:10', mon: 'History - IX A', tue: 'Geography - IX B', wed: 'History - IX A', thu: 'Geography - IX B', fri: 'History - IX A' },
    { time: '02:10 - 02:20', mon: 'Tea Break', tue: 'Tea Break', wed: 'Tea Break', thu: 'Tea Break', fri: 'Tea Break', isBreak: true },
    { time: '02:20 - 03:05', mon: 'Geography - IX B', tue: 'History - IX A', wed: 'Geography - IX B', thu: 'History - IX A', fri: 'Geography - IX B' },
    { time: '03:05 - 03:50', mon: 'Art - VIII A', tue: 'Music - VIII B', wed: 'Art - VIII A', thu: 'Music - VIII B', fri: 'Art - VIII A' },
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
