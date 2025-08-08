
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockResourceBookings } from '@/lib/mock-data';
import type { ResourceBooking } from '@/lib/types';

function ResourceScheduleTable({ title, bookings }: { title: string; bookings: ResourceBooking[] }) {
    const approvedBookings = bookings.filter(b => b.status === 'Approved');

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title} Schedule</CardTitle>
                <CardDescription>A list of all approved bookings for this resource.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto max-h-96">
                    <Table>
                        <TableHeader className="sticky top-0 bg-background">
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead>Booked By</TableHead>
                                <TableHead>Purpose</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvedBookings.length > 0 ? (
                                approvedBookings.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(b => (
                                    <TableRow key={b.id}>
                                        <TableCell className="font-medium">{b.date}</TableCell>
                                        <TableCell>{b.time}</TableCell>
                                        <TableCell>{b.teacherName}</TableCell>
                                        <TableCell>{b.purpose}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">No approved bookings for the {title}.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}


export default function TeacherResourcesPage() {
    const [bookings, setBookings] = useState<ResourceBooking[]>(mockResourceBookings);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">School Resources</h1>
                <p className="mt-1 text-muted-foreground">
                    View booking schedules for shared school resources. To book a resource, use the "Book Resource" button in the header.
                </p>
            </div>
            
            <Tabs defaultValue="auditorium">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="auditorium">Auditorium</TabsTrigger>
                <TabsTrigger value="sports-ground">Sports Ground</TabsTrigger>
              </TabsList>
              <TabsContent value="auditorium">
                 <ResourceScheduleTable title="Auditorium" bookings={bookings.filter(b => b.resource === 'Auditorium')} />
              </TabsContent>
              <TabsContent value="sports-ground">
                <ResourceScheduleTable title="Sports Ground" bookings={bookings.filter(b => b.resource === 'Sports Ground')} />
              </TabsContent>
            </Tabs>
        </div>
    );
}
