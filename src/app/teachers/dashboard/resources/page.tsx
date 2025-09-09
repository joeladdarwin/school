
"use client";

import { useState, useMemo, useEffect } from 'react';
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
import type { ResourceBooking, Resource } from '@/lib/types';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Library } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogDescription,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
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

function TeacherResourcesClient() {
    const [bookings, setBookings] = useState<ResourceBooking[]>([]);
    const [resources, setResources] = useState<Resource[]>([]);
    const [selectedResource, setSelectedResource] = useState<string>('');
    const { toast } = useToast();
    
    const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
    const [resource, setResourceState] = useState<string | undefined>();
    const [bookingDate, setBookingDate] = useState<Date | undefined>();
    const [bookingStartTime, setBookingStartTime] = useState("");
    const [bookingEndTime, setBookingEndTime] = useState("");
    const [bookingPurpose, setBookingPurpose] = useState("");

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

    const filteredBookings = useMemo(() => {
        return bookings.filter(b => b.resource === selectedResource);
    }, [bookings, selectedResource]);
    
    const resetResourceModal = () => {
        setResourceState(undefined);
        setBookingDate(undefined);
        setBookingStartTime("");
        setBookingEndTime("");
        setBookingPurpose("");
    }
  
    const handleResourceModalOpenChange = (isOpen: boolean) => {
        setIsResourceModalOpen(isOpen);
        if(!isOpen) {
            resetResourceModal();
        }
    }
  
    const handleResourceSubmit = () => {
        if (!resource || !bookingDate || !bookingStartTime || !bookingEndTime) {
             toast({
                title: "Incomplete Form",
                description: "Please fill out all fields.",
                variant: "destructive",
            });
            return;
        }

        const requestedDate = format(bookingDate, 'yyyy-MM-dd');
        
        const requestedStartMinutes = parseInt(bookingStartTime.split(':')[0]) * 60 + parseInt(bookingStartTime.split(':')[1]);
        const requestedEndMinutes = parseInt(bookingEndTime.split(':')[0]) * 60 + parseInt(bookingEndTime.split(':')[1]);

        if (requestedStartMinutes >= requestedEndMinutes) {
            toast({
                title: "Invalid Time",
                description: "The start time must be before the end time.",
                variant: "destructive",
            });
            return;
        }

        const conflict = bookings.find(booking => {
            if (booking.resource !== resource || format(new Date(booking.date), 'yyyy-MM-dd') !== requestedDate || booking.status !== 'Approved') {
                return false;
            }
            const [existingStart, existingEnd] = booking.time.split(' - ');
            const existingStartMinutes = parseInt(existingStart.split(':')[0]) * 60 + parseInt(existingStart.split(':')[1]);
            const existingEndMinutes = parseInt(existingEnd.split(':')[0]) * 60 + parseInt(existingEnd.split(':')[1]);

            return requestedStartMinutes < existingEndMinutes && requestedEndMinutes > existingStartMinutes;
        });

        if (conflict) {
            toast({
                title: "Booking Conflict",
                description: `The ${resource} is already booked from ${conflict.time} on this day.`,
                variant: "destructive",
            });
            return;
        }

        console.log("Resource booking submitted:", { resource, bookingDate: requestedDate, time: `${bookingStartTime} - ${bookingEndTime}`, bookingPurpose });
        toast({
            title: "Resource Request Submitted",
            description: `Your request to book the ${resource} has been sent for approval.`,
        });
        handleResourceModalOpenChange(false);
    }
    
    return (
        <Dialog open={isResourceModalOpen} onOpenChange={handleResourceModalOpenChange}>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">School Resources</h1>
                        <p className="mt-1 text-muted-foreground">
                            View booking schedules and request to book a shared school resource.
                        </p>
                    </div>
                     <DialogTrigger asChild>
                        <Button>
                            <Library className="mr-2 h-4 w-4" />
                            Book a Resource
                        </Button>
                    </DialogTrigger>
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

            </div>
             <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Book a School Resource</DialogTitle>
                    <DialogDescription>
                        Request to book a shared resource like the auditorium or sports ground.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="resource-type" className="text-right">
                            Resource
                        </Label>
                        <div className="col-span-3">
                            <Select value={resource} onValueChange={setResourceState}>
                                <SelectTrigger id="resource-type">
                                    <SelectValue placeholder="Select a resource" />
                                </SelectTrigger>
                                <SelectContent>
                                    {resources.map(resource => (
                                         <SelectItem key={resource.id} value={resource.name}>{resource.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="booking-date" className="text-right">
                            Date
                        </Label>
                        <div className="col-span-3">
                            <Calendar
                                mode="single"
                                selected={bookingDate}
                                onSelect={setBookingDate}
                                className="rounded-md border w-auto inline-block"
                                disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 2))}
                            />
                        </div>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="booking-start-time" className="text-right">
                            Start Time
                        </Label>
                        <Input id="booking-start-time" type="time" className="col-span-3" value={bookingStartTime} onChange={(e) => setBookingStartTime(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="booking-end-time" className="text-right">
                            End Time
                        </Label>
                        <Input id="booking-end-time" type="time" className="col-span-3" value={bookingEndTime} onChange={(e) => setBookingEndTime(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-4 items-start gap-4">
                        <Label htmlFor="booking-purpose" className="text-right pt-2">
                            Purpose
                        </Label>
                        <div className="col-span-3">
                            <Textarea
                                id="booking-purpose"
                                value={bookingPurpose}
                                onChange={(e) => setBookingPurpose(e.target.value)}
                                placeholder="e.g., Annual day practice for Class 10"
                                rows={3}
                            />
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => handleResourceModalOpenChange(false)}>Cancel</Button>
                    <Button type="submit" onClick={handleResourceSubmit} disabled={!resource || !bookingDate || !bookingStartTime || !bookingEndTime || !bookingPurpose}>Submit Request</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function TeacherResourcesPage() {
    return <TeacherResourcesClient />;
}
