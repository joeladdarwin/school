
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import type { DateRange } from "react-day-picker";
import { useToast } from '@/hooks/use-toast';
import { format } from "date-fns";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type LeaveRequest = {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

const mockLeaveHistory: LeaveRequest[] = [
    { id: 'leave-1', startDate: '2024-07-15', endDate: '2024-07-15', reason: 'Fever and cold.', status: 'Approved' },
    { id: 'leave-2', startDate: '2024-06-20', endDate: '2024-06-21', reason: 'Family function.', status: 'Approved' },
    { id: 'leave-3', startDate: '2024-05-10', endDate: '2024-05-10', reason: 'Not feeling well.', status: 'Rejected' },
];

export default function ApplyLeavePage() {
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    const [reason, setReason] = useState('');
    const [leaveHistory, setLeaveHistory] = useState<LeaveRequest[]>(mockLeaveHistory);
    const { toast } = useToast();

    const handleSubmit = () => {
        if (!dateRange?.from || !reason) {
            toast({
                title: 'Incomplete Information',
                description: 'Please select a date and provide a reason for your leave.',
                variant: 'destructive',
            });
            return;
        }

        const newRequest: LeaveRequest = {
            id: `leave-${Date.now()}`,
            startDate: format(dateRange.from, 'yyyy-MM-dd'),
            endDate: format(dateRange.to || dateRange.from, 'yyyy-MM-dd'),
            reason,
            status: 'Pending',
        };

        setLeaveHistory(prev => [newRequest, ...prev]);

        toast({
            title: 'Leave Request Submitted',
            description: 'Your request has been sent to your class teacher for approval.',
        });

        // Reset form
        setDateRange(undefined);
        setReason('');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Apply for Leave</h1>
                <p className="mt-1 text-muted-foreground">
                    Submit your leave requests here. They will be sent to your class teacher for approval.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>New Leave Request</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                           <Label>Select Date(s)</Label>
                            <Calendar
                                mode="range"
                                selected={dateRange}
                                onSelect={setDateRange}
                                className="rounded-md border p-0"
                                disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Reason for Leave</Label>
                            <Textarea
                                id="reason"
                                placeholder="Please specify the reason for your absence..."
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleSubmit} className="w-full">Submit Request</Button>
                    </CardFooter>
                </Card>

                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Leave History</CardTitle>
                        <CardDescription>A record of your past leave requests.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-96">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Dates</TableHead>
                                        <TableHead>Reason</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {leaveHistory.map(req => (
                                        <TableRow key={req.id}>
                                            <TableCell className="font-medium whitespace-nowrap">
                                                {format(new Date(req.startDate), 'dd MMM yyyy')}
                                                {req.startDate !== req.endDate && ` - ${format(new Date(req.endDate), 'dd MMM yyyy')}`}
                                            </TableCell>
                                            <TableCell className="text-muted-foreground truncate max-w-xs">{req.reason}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge className={cn({
                                                    'bg-yellow-500 text-white': req.status === 'Pending',
                                                    'bg-green-500 text-white': req.status === 'Approved',
                                                    'bg-red-500 text-white': req.status === 'Rejected',
                                                })}>
                                                    {req.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
