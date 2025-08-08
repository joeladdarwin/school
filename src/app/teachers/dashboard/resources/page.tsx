
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { mockResourceBookings } from '@/lib/mock-data';
import type { ResourceBooking } from '@/lib/types';
import { Label } from '@/components/ui/label';

const resources = ['Auditorium', 'Sports Ground'];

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
    const [selectedResource, setSelectedResource] = useState<string>(resources[0]);

    const filteredBookings = useMemo(() => {
        return bookings.filter(b => b.resource === selectedResource);
    }, [bookings, selectedResource]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">School Resources</h1>
                <p className="mt-1 text-muted-foreground">
                    View booking schedules for shared school resources. To book a resource, use the "Book Resource" button in the header.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                     <div className="space-y-2">
                        <Label htmlFor="resource-select">Select a Resource</Label>
                        <Select value={selectedResource} onValueChange={setSelectedResource}>
                            <SelectTrigger id="resource-select" className="w-full md:w-[300px]">
                                <SelectValue placeholder="Select a resource..." />
                            </SelectTrigger>
                            <SelectContent>
                                {resources.map(resource => (
                                     <SelectItem key={resource} value={resource}>{resource}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <ResourceScheduleTable title={selectedResource} bookings={filteredBookings} />
                </CardContent>
            </Card>

        </div>
    );
}
