
"use client";

import { useState, useEffect, useTransition } from 'react';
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
import { getBudgetRequests, updateBudgetRequestStatusAction } from '@/lib/actions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';

const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

export default function BudgetApprovalPage() {
    const [requests, setRequests] = useState<BudgetRequest[]>([]);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [requestToReject, setRequestToReject] = useState<BudgetRequest | null>(null);
    const [rejectionReason, setRejectionReason] = useState("");
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const fetchRequests = () => {
        startTransition(() => {
            getBudgetRequests().then(setRequests);
        });
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleApproveRequest = (id: string) => {
        startTransition(async () => {
            const result = await updateBudgetRequestStatusAction(id, 'Approved');
            if (result.success) {
                toast({ title: "Request Approved", description: result.message });
                fetchRequests();
            } else {
                toast({ title: "Error", description: result.message, variant: 'destructive' });
            }
        });
    };
    
    const handleOpenRejectModal = (request: BudgetRequest) => {
        setRequestToReject(request);
        setRejectionReason("");
        setIsRejectModalOpen(true);
    };

    const handleConfirmReject = () => {
        if (!requestToReject || !rejectionReason) {
             toast({
                title: "Reason Required",
                description: "Please provide a reason for rejecting the request.",
                variant: "destructive"
            });
            return;
        }

        startTransition(async () => {
            const result = await updateBudgetRequestStatusAction(requestToReject.id, 'Rejected', rejectionReason);
             if (result.success) {
                toast({ title: "Request Rejected", description: result.message });
                fetchRequests();
                setIsRejectModalOpen(false);
                setRequestToReject(null);
            } else {
                toast({ title: "Error", description: result.message, variant: 'destructive' });
            }
        });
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
                                {isPending ? (
                                    <TableRow><TableCell colSpan={8} className="h-24 text-center">Loading requests...</TableCell></TableRow>
                                ) : sortedRequests.map((request) => (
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
                                                    <Button variant="outline" size="icon" className="text-green-600 hover:text-green-600 border-green-600 hover:bg-green-50" onClick={() => handleApproveRequest(request.id)}>
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="icon" className="text-red-600 hover:text-red-600 border-red-600 hover:bg-red-50" onClick={() => handleOpenRejectModal(request)}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && requests.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={8} className="text-center h-24">No budget requests found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Reject Budget Request</DialogTitle>
                        <DialogDescription>
                            Please provide a reason for rejecting this request from <span className="font-semibold">{requestToReject?.teacherName}</span> for the item <span className="font-semibold">"{requestToReject?.itemName}"</span>.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-2">
                        <Label htmlFor="rejection-reason">Reason for Rejection</Label>
                        <Textarea 
                            id="rejection-reason"
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="e.g., Item not in budget, insufficient details..."
                        />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button variant="destructive" onClick={handleConfirmReject} disabled={isPending}>
                            {isPending ? 'Rejecting...' : 'Confirm Rejection'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
