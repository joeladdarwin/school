
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { BudgetRequest } from "@/lib/types";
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
import { getBudgetRequests } from '@/lib/actions';

const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

export default function BudgetApprovalPage() {
    const [requests, setRequests] = useState<BudgetRequest[]>([]);

    useEffect(() => {
        getBudgetRequests().then(setRequests);
    }, []);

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
                <h1 className="text-2xl font-bold font-headline">Budget Requests</h1>
                <p className="mt-1 text-muted-foreground">
                    Review and approve or reject budget requests from teachers.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Budget Applications</CardTitle>
                    <CardDescription>
                        The following requests have been submitted by teachers.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Requested On</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead>Teacher</TableHead>
                                    <TableHead>Item</TableHead>
                                    <TableHead>Cost</TableHead>
                                    <TableHead>Reason</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sortedRequests.map((request) => (
                                    <TableRow key={request.id}>
                                        <TableCell>{format(parseISO(request.date), "dd MMM, yyyy")}</TableCell>
                                        <TableCell>{format(parseISO(request.dueDate), "dd MMM, yyyy")}</TableCell>
                                        <TableCell className="font-medium">{request.teacherName}</TableCell>
                                        <TableCell>{request.itemName} (Qty: {request.quantity})</TableCell>
                                        <TableCell>{formatCurrency(request.estimatedCost)}</TableCell>
                                        <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={cn({
                                                    "bg-yellow-500 text-yellow-50": request.status === 'Pending',
                                                    "bg-green-500 text-green-50": request.status === 'Approved',
                                                    "bg-red-500 text-red-50": request.status === 'Rejected',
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
                                {requests.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={8} className="text-center h-24">No budget requests found.</TableCell>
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
