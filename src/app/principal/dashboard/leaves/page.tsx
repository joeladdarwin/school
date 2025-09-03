
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { LeaveApplication } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { getLeaveApplications } from '@/lib/actions';

export default function LeaveApprovalPage() {
    const [leaveRequests, setLeaveRequests] = useState<LeaveApplication[]>([]);

    useEffect(() => {
        getLeaveApplications().then(setLeaveRequests);
    }, []);


    const handleRequestStatusChange = (id: string, newStatus: 'Approved' | 'Rejected') => {
        setLeaveRequests(prevRequests => 
            prevRequests.map(req => req.id === id ? { ...req, status: newStatus } : req)
        );
        // In a real app, you would call a server action here to update the database.
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Leave Requests</h1>
                <p className="mt-1 text-muted-foreground">
                    Review and approve or reject leave applications from teachers.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Pending Applications</CardTitle>
                    <CardDescription>
                        The following leave requests are awaiting your approval.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Teacher Name</TableHead>
                                    <TableHead>Date(s)</TableHead>
                                    <TableHead>Duration</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {leaveRequests.map((request) => (
                                    <TableRow key={request.id}>
                                        <TableCell className="font-medium">{request.teacherName}</TableCell>
                                        <TableCell>
                                            {format(new Date(request.startDate), "MMM d, yyyy")}
                                            {request.startDate !== request.endDate && ` - ${format(new Date(request.endDate), "MMM d, yyyy")}`}
                                        </TableCell>
                                        <TableCell>{request.duration.replace('-', ' ')}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={cn({
                                                    "bg-yellow-500": request.status === 'Pending',
                                                    "bg-green-500": request.status === 'Approved',
                                                    "bg-red-500": request.status === 'Rejected',
                                                })}
                                            >
                                                {request.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right space-x-2">
                                            {request.status === 'Pending' && (
                                                <>
                                                    <Button variant="outline" size="icon" className="text-green-600 hover:text-green-600 border-green-600 hover:bg-green-50" onClick={() => handleRequestStatusChange(request.id, 'Approved')}>
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="icon" className="text-red-600 hover:text-red-600 border-red-600 hover:bg-red-50" onClick={() => handleRequestStatusChange(request.id, 'Rejected')}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {leaveRequests.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">No leave requests found.</TableCell>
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
