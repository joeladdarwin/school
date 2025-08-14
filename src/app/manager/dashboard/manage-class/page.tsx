
"use client";

import { useState, useMemo, useEffect, useActionState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import type { TeacherClass, StaffMember } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getStaffDirectory, getClasses, addClassAction, updateClassAction, deleteClassAction } from '@/lib/actions';
import { useFormStatus } from 'react-dom';


function SubmitButton({ isEditing }: { isEditing: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {isEditing ? (pending ? 'Saving...' : 'Save Changes') : (pending ? 'Saving...' : 'Save Class')}
        </Button>
    )
}

export default function ManageClassPage() {
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    // Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClass, setEditingClass] = useState<TeacherClass | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [classToDelete, setClassToDelete] = useState<TeacherClass | null>(null);
    
    // Action states for forms
    const [addActionState, addFormAction] = useActionState(addClassAction, { message: null, errors: {} });
    const [editActionState, editFormAction] = useActionState(updateClassAction, { message: null, errors: {} });

    const fetchAllData = () => {
        startTransition(async () => {
            const [fetchedClasses, fetchedStaff] = await Promise.all([
                getClasses(),
                getStaffDirectory(),
            ]);
            setClasses(fetchedClasses);
            setStaff(fetchedStaff);
        });
    };

    useEffect(() => {
        fetchAllData();
    }, []);
    
    useEffect(() => {
        if(addActionState.message) {
            if(addActionState.errors && Object.keys(addActionState.errors).length > 0) {
                 toast({ title: 'Error', description: addActionState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: addActionState.message });
                setIsModalOpen(false);
                fetchAllData();
            }
        }
    }, [addActionState, toast]);

    useEffect(() => {
        if(editActionState.message) {
            if(editActionState.errors && Object.keys(editActionState.errors).length > 0) {
                 toast({ title: 'Error', description: editActionState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: editActionState.message });
                setIsModalOpen(false);
                setEditingClass(null);
                fetchAllData();
            }
        }
    }, [editActionState, toast]);


    const groupedClasses = useMemo(() => {
        const groups: { [key: string]: TeacherClass[] } = {};
        classes.forEach(cls => {
            const standardName = cls.name.split(',')[0].trim();
            if (!groups[standardName]) {
                groups[standardName] = [];
            }
            groups[standardName].push(cls);
            groups[standardName].sort((a, b) => (a.section || '').localeCompare(b.section || ''));
        });

        return Object.entries(groups).sort((a,b) => {
            const numA = parseInt(a[0].replace('Std ', ''), 10) || 0;
            const numB = parseInt(b[0].replace('Std ', ''), 10) || 0;
            return numA - numB;
        });
    }, [classes]);

    const availableTeachers = useMemo(() => {
        const assignedTeacherIds = new Set(classes.map(c => c.classTeacherId).filter(Boolean));
        return staff.filter(teacher => {
            const isAssignableRole = teacher.role === 'Teacher' || teacher.role === 'Principal';
            if (!isAssignableRole) return false;

            const isAlreadyAssigned = assignedTeacherIds.has(teacher.id);
            const isCurrentlyEditingThisTeacher = editingClass && teacher.id === editingClass.classTeacherId;

            return !isAlreadyAssigned || isCurrentlyEditingThisTeacher;
        });
    }, [classes, staff, editingClass]);
    
    const openAddModal = () => {
        setEditingClass(null);
        setIsModalOpen(true);
    }
    
    const openEditModal = (cls: TeacherClass) => {
        setEditingClass(cls);
        setIsModalOpen(true);
    }

    const openDeleteModal = (cls: TeacherClass) => {
        setClassToDelete(cls);
        setIsDeleteModalOpen(true);
    }
    
    const handleConfirmDelete = () => {
        if (!classToDelete) return;

        startTransition(async () => {
            await deleteClassAction(classToDelete.id);
            toast({ title: 'Success', description: `Class ${classToDelete.name}, Section ${classToDelete.section} deleted.` });
            fetchAllData();
            setIsDeleteModalOpen(false);
            setClassToDelete(null);
        });
    }

    return (
        <div className="space-y-8">
             <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Classes</h1>
                    <p className="mt-1 text-muted-foreground">
                        Create new classes, manage sections, and assign teachers.
                    </p>
                </div>
                 <Button onClick={openAddModal}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Class
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Existing Classes & Sections</CardTitle>
                    <CardDescription>
                        A list of all standards and their sections currently in the school.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {groupedClasses.length > 0 ? (
                        <Accordion type="multiple" className="w-full space-y-4">
                            {groupedClasses.map(([standard, sections]) => (
                                <AccordionItem key={standard} value={standard} className="border rounded-lg">
                                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                                        {standard}
                                    </AccordionTrigger>
                                    <AccordionContent className="p-6 pt-0">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Section</TableHead>
                                                    <TableHead>Class Teacher</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {sections.map(section => (
                                                    <TableRow key={section.id}>
                                                        <TableCell className="font-medium">{section.section}</TableCell>
                                                        <TableCell>{section.classTeacherName || 'Not Assigned'}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditModal(section)}>
                                                                <Edit className="h-4 w-4"/>
                                                            </Button>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => openDeleteModal(section)}>
                                                                <Trash2 className="h-4 w-4"/>
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>No classes have been created yet.</p>
                            <p className="text-sm">Click "Add New Class" to get started.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingClass ? 'Edit Class' : 'Add New Class'}</DialogTitle>
                        <DialogDescription>
                           Enter the details for the class.
                        </DialogDescription>
                    </DialogHeader>
                    <form action={editingClass ? editFormAction : addFormAction}>
                        {editingClass && <input type="hidden" name="id" value={editingClass.id} />}
                        <div className="py-4 space-y-4">
                            <div className="space-y-2">
                               <Label htmlFor="standard-name">Standard Name</Label>
                               <Input id="standard-name" name="name" placeholder="e.g., Std 9" defaultValue={editingClass?.name} />
                               {(addActionState?.errors?.name || editActionState?.errors?.name) && <p className="text-sm text-destructive">Standard name is required.</p>}
                            </div>
                            <div className="space-y-2">
                               <Label htmlFor="section-name">Section Name</Label>
                               <Input id="section-name" name="section" placeholder="e.g., C" defaultValue={editingClass?.section} />
                               {(addActionState?.errors?.section || editActionState?.errors?.section) && <p className="text-sm text-destructive">Section is required.</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="class-teacher">Class Teacher</Label>
                                <Select name="classTeacherId" defaultValue={editingClass?.classTeacherId}>
                                    <SelectTrigger id="class-teacher">
                                        <SelectValue placeholder="Select a teacher (optional)" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None</SelectItem>
                                        {availableTeachers.map((teacher) => (
                                            <SelectItem key={teacher.id} value={teacher.id}>
                                                {teacher.firstName} {teacher.lastName}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <SubmitButton isEditing={!!editingClass} />
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete the class <span className="font-semibold">{classToDelete?.name}, Section {classToDelete?.section}</span>. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                             {isPending ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
