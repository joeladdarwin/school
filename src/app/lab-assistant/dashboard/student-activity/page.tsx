
"use client";

import { useState, useMemo, useEffect, useTransition, useActionState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Edit, Trash2, ChevronLeft, ChevronRight, UserPlus, X } from 'lucide-react';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getLabInventory, getStaffDirectory, getTeacherClasses, addLabExperimentAction, getLabExperiments } from '@/lib/actions';
import type { InventoryItem, StaffMember, TeacherClass, Student, LabExperiment } from '@/lib/types';
import { useFormStatus } from 'react-dom';
import { format, startOfWeek, endOfWeek, addWeeks, subWeeks, parseISO } from 'date-fns';
import { Textarea } from '@/components/ui/textarea';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Saving...' : 'Save Activity'}
        </Button>
    )
}

export default function StudentActivityPage() {
    const [experiments, setExperiments] = useState<LabExperiment[]>([]);
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [students, setStudents] = useState<Student[]>([]);
    const [teachers, setTeachers] = useState<StaffMember[]>([]);
    const [labAssistant, setLabAssistant] = useState<StaffMember | null>(null);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [addState, addAction] = useActionState(addLabExperimentAction, { message: null, errors: {} });
    
    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));

    const fetchPageData = (department?: string) => {
        startTransition(async () => {
            const [inventoryData, teacherData, classData, experimentData] = await Promise.all([
                getLabInventory(),
                getStaffDirectory(),
                getTeacherClasses(),
                getLabExperiments()
            ]);
            
            const allStudents = classData.flatMap(c => c.students.map(s => ({...s, className: c.name})));
            setStudents(allStudents);
            setInventory(inventoryData.filter(i => i.department === department));
            setTeachers(teacherData.filter(t => t.role === 'Teacher'));

            if (department) {
                setExperiments(experimentData.filter(e => e.labName === department));
            } else {
                setExperiments(experimentData);
            }
        });
    };
    
    useEffect(() => {
        const getLabAssistantDetails = async () => {
            const loginId = localStorage.getItem('teacherUsername');
            if(loginId) {
                const staff = await getStaffDirectory();
                const assistant = staff.find(s => s.loginId === loginId);
                if (assistant) {
                    setLabAssistant(assistant);
                    fetchPageData(assistant.department);
                } else {
                    fetchPageData();
                }
            } else {
                fetchPageData();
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
                if(labAssistant) fetchPageData(labAssistant.department);
            }
        }
    }, [addState, toast, labAssistant]);

    const weekExperiments = useMemo(() => {
        const start = currentWeek;
        const end = endOfWeek(currentWeek, { weekStartsOn: 1 });
        return experiments.filter(exp => {
            const expDate = parseISO(exp.dateTime);
            return expDate >= start && expDate <= end;
        }).sort((a,b) => parseISO(b.dateTime).getTime() - parseISO(a.dateTime).getTime());
    }, [experiments, currentWeek]);

    const weekTitle = `${format(startOfWeek(currentWeek, { weekStartsOn: 1 }), 'MMM d')} - ${format(endOfWeek(currentWeek, { weekStartsOn: 1 }), 'MMM d, yyyy')}`;

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <CardTitle>Weekly Student Activity</CardTitle>
                                <CardDescription>A log of all experiments conducted in the {labAssistant?.department} lab.</CardDescription>
                            </div>
                             <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}>
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <span className="font-medium text-center w-48">{weekTitle}</span>
                                <Button variant="outline" size="icon" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                                <DialogTrigger asChild>
                                    <Button className="w-full sm:w-auto" disabled={!labAssistant}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add Activity
                                    </Button>
                                </DialogTrigger>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                         <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date & Time</TableHead>
                                        <TableHead>Student</TableHead>
                                        <TableHead>Class</TableHead>
                                        <TableHead>Experiment</TableHead>
                                        <TableHead>Assisted By</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isPending ? (
                                        <TableRow><TableCell colSpan={5} className="h-24 text-center">Loading activities...</TableCell></TableRow>
                                    ) : weekExperiments.map((exp) => (
                                        <TableRow key={exp.id}>
                                            <TableCell className="font-medium">{format(parseISO(exp.dateTime), 'PPP p')}</TableCell>
                                            <TableCell>{exp.studentName}</TableCell>
                                            <TableCell>{exp.className}, {exp.section}</TableCell>
                                            <TableCell>{exp.experimentDone}</TableCell>
                                            <TableCell>{exp.assistedTeacher}</TableCell>
                                        </TableRow>
                                    ))}
                                    {!isPending && weekExperiments.length === 0 && (
                                        <TableRow><TableCell colSpan={5} className="h-24 text-center">No activities logged for this week.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                         </div>
                    </CardContent>
                </Card>
            </div>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Student Activity</DialogTitle>
                    <DialogDescription>Log the details of an experiment conducted by a student.</DialogDescription>
                </DialogHeader>
                <form action={addAction} className="space-y-4 py-4">
                    <input type="hidden" name="labName" value={labAssistant?.department || ''} />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <Label htmlFor="studentId">Student</Label>
                            <Select name="studentId">
                                <SelectTrigger><SelectValue placeholder="Select a student..." /></SelectTrigger>
                                <SelectContent>{students.map(s => <SelectItem key={s.id} value={`${s.id}|${s.name}|${s.className}`}>{s.name} ({s.className})</SelectItem>)}</SelectContent>
                            </Select>
                             {addState?.errors?.studentId && <p className="text-sm text-destructive">{addState.errors.studentId.join(', ')}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="assistedTeacher">Assisted Teacher</Label>
                             <Select name="assistedTeacher">
                                <SelectTrigger><SelectValue placeholder="Select a teacher..." /></SelectTrigger>
                                <SelectContent>{teachers.map(t => <SelectItem key={t.id} value={`${t.firstName} ${t.lastName}`}>{t.firstName} {t.lastName}</SelectItem>)}</SelectContent>
                            </Select>
                            {addState?.errors?.assistedTeacher && <p className="text-sm text-destructive">{addState.errors.assistedTeacher.join(', ')}</p>}
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="experimentDone">Experiment Done</Label>
                        <Textarea id="experimentDone" name="experimentDone" placeholder="e.g., Titration of HCl vs NaOH" />
                        {addState?.errors?.experimentDone && <p className="text-sm text-destructive">{addState.errors.experimentDone.join(', ')}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="productsUsed">Products Used (up to 20)</Label>
                        <Select name="productsUsed" multiple>
                            <SelectTrigger><SelectValue placeholder="Select items from inventory..." /></SelectTrigger>
                            <SelectContent>
                                {inventory.map(item => <SelectItem key={item.id} value={item.name}>{item.name} ({item.quantity} available)</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <Label htmlFor="date">Date</Label>
                           <Input id="date" name="date" type="date" />
                           {addState?.errors?.date && <p className="text-sm text-destructive">{addState.errors.date.join(', ')}</p>}
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="time">Time</Label>
                           <Input id="time" name="time" type="time" />
                           {addState?.errors?.time && <p className="text-sm text-destructive">{addState.errors.time.join(', ')}</p>}
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
