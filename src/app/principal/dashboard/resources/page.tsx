
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from '@/hooks/use-toast';
import { mockResourceBookings } from '@/lib/mock-data';
import type { ResourceBooking, Resource } from '@/lib/types';
import { Label } from '@/components/ui/label';
import { getResources } from '@/lib/actions';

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


export default function ResourcesPage() {
    const [bookings, setBookings] = useState<ResourceBooking[]>(mockResourceBookings);
    const [resources, setResources] = useState<Resource[]>([]);
    const [selectedResource, setSelectedResource] = useState<string>('');
    const { toast } = useToast();

     useEffect(() => {
        const fetchResources = async () => {
            const data = await getResources();
            setResources(data);
            if (data.length > 0) {
                setSelectedResource(data[0].name);
            }
        };
        fetchResources();
    }, []);

    const handleStatusChange = (id: string, newStatus: 'Approved' | 'Rejected') => {
        setBookings(prev => 
            prev.map(b => b.id === id ? { ...b, status: newStatus } : b)
        );
         toast({
          title: "Booking Updated",
          description: `The booking request has been ${newStatus.toLowerCase()}.`,
        });
    };

    const pendingRequests = bookings.filter(b => b.status === 'Pending');
    const filteredBookings = bookings.filter(b => b.resource === selectedResource);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Resource Management</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage booking requests for shared school resources.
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
                                     <SelectItem key={resource.id} value={resource.name}>{resource.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    {selectedResource && <ResourceScheduleTable title={selectedResource} bookings={filteredBookings} />}
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Pending Requests</CardTitle>
                    <CardDescription>
                       Review and approve or reject new booking requests from teachers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Resource</TableHead>
                                    <TableHead>Teacher</TableHead>
                                    <TableHead>Date & Time</TableHead>
                                    <TableHead>Purpose</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pendingRequests.map((req) => (
                                    <TableRow key={req.id}>
                                        <TableCell className="font-medium">{req.resource}</TableCell>
                                        <TableCell>{req.teacherName}</TableCell>
                                        <TableCell>{req.date} at {req.time}</TableCell>
                                        <TableCell>{req.purpose}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            <Button variant="outline" size="icon" className="text-green-600 hover:text-green-600 border-green-600 hover:bg-green-50" onClick={() => handleStatusChange(req.id, 'Approved')}>
                                                <Check className="h-4 w-4" />
                                            </Button>
                                            <Button variant="outline" size="icon" className="text-red-600 hover:text-red-600 border-red-600 hover:bg-red-50" onClick={() => handleStatusChange(req.id, 'Rejected')}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {pendingRequests.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">No pending requests.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

        </div>
    );
}
