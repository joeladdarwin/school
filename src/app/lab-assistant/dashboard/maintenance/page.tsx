
'use client'

import { useState, useTransition, useEffect, useActionState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Edit, Trash2, CalendarIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getStaffDirectory, getLabMaintenance, addLabMaintenanceAction } from '@/lib/actions';
import type { LabMaintenance, StaffMember } from '@/lib/types';
import { useFormStatus } from 'react-dom';
import { format, parseISO } from 'date-fns';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Saving...' : 'Save Record'}
        </Button>
    )
}

export default function MaintenancePage() {
    const [maintenanceRecords, setMaintenanceRecords] = useState<LabMaintenance[]>([]);
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const [labAssistant, setLabAssistant] = useState<StaffMember | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const [addState, addAction] = useActionState(addLabMaintenanceAction, { message: null, errors: {} });

    const fetchMaintenanceRecords = (department?: string) => {
        startTransition(async () => {
            let data = await getLabMaintenance();
            if (department) {
                data = data.filter(item => item.labName === department);
            }
            setMaintenanceRecords(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        });
    };

    useEffect(() => {
        const getLabAssistantDetails = async () => {
            const loginId = localStorage.getItem('teacherUsername');
            if (loginId) {
                const staff = await getStaffDirectory();
                const assistant = staff.find(s => s.loginId === loginId);
                if (assistant) {
                    setLabAssistant(assistant);
                    fetchMaintenanceRecords(assistant.department);
                } else {
                    fetchMaintenanceRecords();
                }
            } else {
                fetchMaintenanceRecords();
            }
        };
        getLabAssistantDetails();
    }, []);

    useEffect(() => {
        if(addState.message) {
            if (addState.errors && Object.keys(addState.errors).length > 0) {
                toast({ title: 'Error', description: addState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: addState.message });
                setIsModalOpen(false);
                if(labAssistant) fetchMaintenanceRecords(labAssistant.department);
            }
        }
    }, [addState, toast, labAssistant]);

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Lab Maintenance Log</h1>
                    <p className="mt-1 text-muted-foreground">
                        Record and view all maintenance activities for the {labAssistant?.department} lab.
                    </p>
                </div>
                
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <CardTitle>Maintenance History</CardTitle>
                                <CardDescription>A list of all maintenance checks and activities.</CardDescription>
                            </div>
                            <DialogTrigger asChild>
                                <Button className="w-full sm:w-auto" disabled={!labAssistant}>
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Maintenance Record
                                </Button>
                            </DialogTrigger>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Remarks</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isPending ? (
                                        <TableRow><TableCell colSpan={2} className="h-24 text-center">Loading records...</TableCell></TableRow>
                                    ) : maintenanceRecords.map((record) => (
                                        <TableRow key={record.id}>
                                            <TableCell className="font-medium whitespace-nowrap">{format(parseISO(record.date), 'PPP')}</TableCell>
                                            <TableCell>{record.remarks}</TableCell>
                                        </TableRow>
                                    ))}
                                    {!isPending && maintenanceRecords.length === 0 && (
                                        <TableRow><TableCell colSpan={2} className="h-24 text-center">No maintenance records found.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Maintenance Record</DialogTitle>
                    <DialogDescription>
                        Enter the date and details of the maintenance activity.
                    </DialogDescription>
                </DialogHeader>
                <form action={addAction} className="py-4 space-y-4">
                    <input type="hidden" name="labName" value={labAssistant?.department || ''} />
                    <div className="space-y-2">
                        <Label htmlFor="date">Maintenance Date</Label>
                        <Input id="date" name="date" type="date" />
                        {addState?.errors?.date && <p className="text-sm text-destructive">{addState.errors.date.join(', ')}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="remarks">Remarks / Activities Performed</Label>
                        <Textarea id="remarks" name="remarks" placeholder="e.g., Cleaned all microscopes, checked fire extinguisher..." rows={4} />
                        {addState?.errors?.remarks && <p className="text-sm text-destructive">{addState.errors.remarks.join(', ')}</p>}
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

    