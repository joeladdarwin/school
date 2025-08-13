
"use client";

import { useState, useMemo, useEffect, useActionState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getBudgetRequests, addBudgetRequestAction, getStaffDirectory } from '@/lib/actions';
import type { BudgetRequest, StaffMember } from '@/lib/types';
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
  DialogClose,
} from "@/components/ui/dialog";
import { PlusCircle } from 'lucide-react';
import { useFormStatus } from 'react-dom';

const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
             {pending ? 'Submitting...' : 'Submit Request'}
        </Button>
    )
}

export default function BudgetRequestPage() {
    const [requests, setRequests] = useState<BudgetRequest[]>([]);
    const { toast } = useToast();
    const [loggedInTeacher, setLoggedInTeacher] = useState<StaffMember | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const [addRequestState, formAction] = useActionState(addBudgetRequestAction, { message: null, errors: {} });

    useEffect(() => {
        getBudgetRequests().then(setRequests);
        
        const fetchTeacher = async () => {
            const teacherUsername = localStorage.getItem('teacherUsername');
            if (teacherUsername) {
                const staffDirectory = await getStaffDirectory();
                const teacher = staffDirectory.find(t => t.loginId === teacherUsername);
                setLoggedInTeacher(teacher || null);
            }
        };
        fetchTeacher();
    }, []);

    useEffect(() => {
        if(addRequestState.message) {
            if(addRequestState.errors && Object.keys(addRequestState.errors).length > 0) {
                 toast({ title: 'Validation Failed', description: addRequestState.message, variant: 'destructive' });
            } else if (addRequestState.message.toLowerCase().includes('failed')) {
                 toast({ title: 'Error', description: addRequestState.message, variant: 'destructive' });
            }
            else {
                toast({ title: 'Success!', description: addRequestState.message });
                setIsModalOpen(false);
                getBudgetRequests().then(setRequests);
            }
        }
    }, [addRequestState, toast]);


    const myRequests = useMemo(() => {
        if (!loggedInTeacher) return [];
        return requests
            .filter(req => req.teacherId === loggedInTeacher.id)
            .sort((a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime());
    }, [requests, loggedInTeacher]);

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
                            <Button disabled={!loggedInTeacher}>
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
                 <form action={formAction}>
                    {/* Hidden fields */}
                    <input type="hidden" name="teacherName" value={`${loggedInTeacher?.firstName} ${loggedInTeacher?.lastName}`} />
                    <input type="hidden" name="teacherId" value={loggedInTeacher?.id || ''} />

                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="itemName">Item Name</Label>
                            <Input id="itemName" name="itemName" placeholder="e.g., New Projector" />
                            {addRequestState.errors?.itemName && <p className="text-destructive text-sm mt-1">{addRequestState.errors.itemName.join(', ')}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity</Label>
                                <Input id="quantity" name="quantity" type="number" placeholder="e.g., 1" />
                                {addRequestState.errors?.quantity && <p className="text-destructive text-sm mt-1">{addRequestState.errors.quantity.join(', ')}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="estimatedCost">Estimated Cost (INR)</Label>
                                <Input id="estimatedCost" name="estimatedCost" type="number" placeholder="e.g., 25000" />
                                {addRequestState.errors?.estimatedCost && <p className="text-destructive text-sm mt-1">{addRequestState.errors.estimatedCost.join(', ')}</p>}
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="dueDate">Due Date</Label>
                            <Input id="dueDate" name="dueDate" type="date" />
                            {addRequestState.errors?.dueDate && <p className="text-destructive text-sm mt-1">{addRequestState.errors.dueDate.join(', ')}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reason">Reason for Request</Label>
                            <Textarea id="reason" name="reason" rows={4} placeholder="Justify the need for this item..." />
                            {addRequestState.errors?.reason && <p className="text-destructive text-sm mt-1">{addRequestState.errors.reason.join(', ')}</p>}
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Cancel</Button>
                        </DialogClose>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
