
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockOnDutyRequests } from "@/lib/mock-data";
import type { OnDutyRequest } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function OnDutyApprovalPage() {
    const [requests, setRequests] = useState<OnDutyRequest[]>(mockOnDutyRequests);

    const handleRequestStatusChange = (id: string, newStatus: 'Approved' | 'Rejected') => {
        setRequests(prevRequests =>
            prevRequests.map(req => req.id === id ? { ...req, status: newStatus } : req)
        );
        // In a real app, you would call a server action here to update the database.
    };

    const sortedRequests = [...requests].sort((a, b) => {
        if (a.status === 'Pending' && b.status !== 'Pending') return -1;
        if (a.status !== 'Pending' && b.status === 'Pending') return 1;
        return parseISO(b.date).getTime() - parseISO(a.date).getTime();
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">On-Duty Requests</h1>
                <p className="mt-1 text-muted-foreground">
                    Review and approve or reject on-duty requests for students from teachers.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All On-Duty Applications</CardTitle>
                    <CardDescription>
                        The following requests have been submitted by teachers for student on-duty leave.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {sortedRequests.map((request) => (
                            <AccordionItem key={request.id} value={request.id}>
                                <AccordionTrigger>
                                    <div className="flex justify-between items-center w-full pr-4">
                                        <div className="text-left">
                                           <p className="font-semibold">{request.teacherName}</p>
                                           <p className="text-sm text-muted-foreground">Reason: {request.reason}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p className="text-sm">{format(parseISO(request.date), "dd MMM, yyyy")}</p>
                                            <Badge
                                                className={cn({
                                                    "bg-yellow-500 text-yellow-50": request.status === 'Pending',
                                                    "bg-green-500 text-green-50": request.status === 'Approved',
                                                    "bg-red-500 text-red-50": request.status === 'Rejected',
                                                })}
                                            >
                                                {request.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="p-4 bg-muted/50 rounded-md">
                                       <h4 className="font-semibold mb-2">Students ({request.students.length})</h4>
                                        <div className="overflow-x-auto">
                                           <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Roll No.</TableHead>
                                                        <TableHead>Student Name</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {request.students.map(student => (
                                                        <TableRow key={student.id}>
                                                            <TableCell>{student.rollNumber}</TableCell>
                                                            <TableCell>{student.name}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </div>
                                        {request.status === 'Pending' && (
                                            <div className="flex justify-end gap-2 mt-4">
                                                <Button variant="outline" size="sm" className="text-green-600 hover:text-green-600 border-green-600 hover:bg-green-50" onClick={() => handleRequestStatusChange(request.id, 'Approved')}>
                                                    <Check className="mr-2 h-4 w-4" /> Approve
                                                </Button>
                                                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-600 border-red-600 hover:bg-red-50" onClick={() => handleRequestStatusChange(request.id, 'Rejected')}>
                                                    <X className="mr-2 h-4 w-4" /> Reject
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                     {requests.length === 0 && (
                        <p className="text-center h-24 flex items-center justify-center text-muted-foreground">No on-duty requests found.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
