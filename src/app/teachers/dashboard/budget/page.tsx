
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { mockBudgetRequests } from '@/lib/mock-data';
import type { BudgetRequest } from '@/lib/types';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusCircle } from 'lucide-react';

const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

export default function BudgetRequestPage() {
    const [requests, setRequests] = useState<BudgetRequest[]>(mockBudgetRequests);
    const { toast } = useToast();
    const [teacherName, setTeacherName] = useState("Mr. Ramesh Kumar"); // Mocked for now
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form state
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState<number | string>('');
    const [estimatedCost, setEstimatedCost] = useState<number | string>('');
    const [reason, setReason] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!itemName || !quantity || !estimatedCost || !reason || !dueDate) {
            toast({
                title: "Incomplete Form",
                description: "Please fill out all fields, including the due date.",
                variant: "destructive",
            });
            return;
        }

        const newRequest: BudgetRequest = {
            id: `req-${Date.now()}`,
            teacherId: 'teacher-101', // Mocked
            teacherName: teacherName,
            itemName,
            quantity: Number(quantity),
            estimatedCost: Number(estimatedCost),
            reason,
            status: 'Pending',
            date: new Date().toISOString(),
            dueDate,
        };

        setRequests(prev => [newRequest, ...prev]);

        toast({
          title: "Request Submitted!",
          description: `Your request for "${itemName}" has been sent for approval.`,
        });

        // Reset form and close modal
        setItemName('');
        setQuantity('');
        setEstimatedCost('');
        setReason('');
        setDueDate('');
        setIsModalOpen(false);
    };

    const myRequests = useMemo(() => {
        return requests
            .filter(req => req.teacherName === teacherName)
            .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime());
    }, [requests, teacherName]);

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Budget Requests</h1>
                    <p className="mt-1 text-muted-foreground">
                        Request budget for new items and view the status of your existing requests.
                    </p>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>My Request History</CardTitle>
                            <CardDescription>A list of all your submitted budget requests.</CardDescription>
                        </div>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Create New Request
                            </Button>
                        </DialogTrigger>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[500px]">
                           <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Item</TableHead>
                                        <TableHead>Cost</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {myRequests.map((request) => (
                                        <TableRow key={request.id}>
                                            <TableCell>{format(parseISO(request.date), "dd MMM, yyyy")}</TableCell>
                                            <TableCell className="font-medium">{request.itemName}</TableCell>
                                            <TableCell>{formatCurrency(request.estimatedCost)}</TableCell>
                                            <TableCell className="text-right">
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
                                        </TableRow>
                                    ))}
                                    {myRequests.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
                                                You haven't made any budget requests yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Budget Request</DialogTitle>
                    <DialogDescription>
                        Fill out the form to request a budget for an item. This will be sent for approval.
                    </DialogDescription>
                </DialogHeader>
                 <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4 pt-4 px-0">
                        <div className="space-y-2">
                            <Label htmlFor="itemName">Item Name</Label>
                            <Input id="itemName" placeholder="e.g., New Projector" value={itemName} onChange={(e) => setItemName(e.target.value)} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity</Label>
                                <Input id="quantity" type="number" placeholder="e.g., 1" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="estimatedCost">Estimated Cost (INR)</Label>
                                <Input id="estimatedCost" type="number" placeholder="e.g., 25000" value={estimatedCost} onChange={(e) => setEstimatedCost(Number(e.target.value))} />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="dueDate">Due Date</Label>
                            <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Reason for Request</Label>
                            <Textarea id="reason" rows={4} placeholder="Justify the need for this item..." value={reason} onChange={(e) => setReason(e.target.value)} />
                        </div>
                    </CardContent>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit">Submit Request</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
