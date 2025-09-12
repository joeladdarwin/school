
"use client";

import { useState, useMemo, useEffect, useActionState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import type { TeacherClass, StaffMember, SubjectTeacher } from "@/lib/types";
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

function ManageClassContent({ initialClasses, initialStaff }: { initialClasses: TeacherClass[], initialStaff: StaffMember[] }) {
    const [classes, setClasses] = useState<TeacherClass[]>(initialClasses);
    const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    // Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClass, setEditingClass] = useState<TeacherClass | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [classToDelete, setClassToDelete] = useState<TeacherClass | null>(null);
    
    // State for subject management in the modal
    const [subjects, setSubjects] = useState<SubjectTeacher[]>([]);
    const [currentSubject, setCurrentSubject] = useState("");
    const [currentTeacherId, setCurrentTeacherId] = useState("");
    const [showAddSubject, setShowAddSubject] = useState(false);
    
    // Action states for forms
    const [addActionState, addFormAction] = useActionState(addClassAction, { message: null, errors: {} });
    const [editActionState, editFormAction] = useActionState(updateClassAction, { message: null, errors: {} });

    const refreshData = () => {
        startTransition(async () => {
            const [fetchedClasses, fetchedStaff] = await Promise.all([
                getClasses(),
                getStaffDirectory(),
            ]);
            setClasses(fetchedClasses);
            setStaff(fetchedStaff.filter(s => s.role === 'Teacher'));
        });
    };
    
    const handleFormSubmission = (state: { message: string | null, errors: any }) => {
        if(state.message) {
            if(state.errors && Object.keys(state.errors).length > 0) {
                 toast({ title: 'Error', description: state.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: state.message });
                setIsModalOpen(false);
                setEditingClass(null);
                refreshData();
            }
        }
    }

    useEffect(() => {if(addActionState.message) handleFormSubmission(addActionState)}, [addActionState]);
    useEffect(() => {if(editActionState.message) handleFormSubmission(editActionState)}, [editActionState]);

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
            const numA = parseInt(a[0].replace(/\D/g, ''), 10) || 0;
            const numB = parseInt(b[0].replace(/\D/g, ''), 10) || 0;
            return numA - numB;
        });
    }, [classes]);
    
    const openAddModal = () => {
        setEditingClass(null);
        setSubjects([]);
        setShowAddSubject(false);
        setIsModalOpen(true);
    }
    
    const openEditModal = (cls: TeacherClass) => {
        setEditingClass(cls);
        setSubjects(cls.subjects || []);
        setShowAddSubject(false);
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
            refreshData();
            setIsDeleteModalOpen(false);
            setClassToDelete(null);
        });
    }

    const handleAddSubject = () => {
        if (currentSubject && currentTeacherId) {
            const teacher = staff.find(s => s.id === currentTeacherId);
            if (teacher) {
                setSubjects(prev => [...prev, { subjectName: currentSubject, teacherId: currentTeacherId, teacherName: `${teacher.firstName} ${teacher.lastName}` }]);
                setCurrentSubject("");
                setCurrentTeacherId("");
                setShowAddSubject(false);
            }
        }
    };
    
    const handleDeleteSubject = (index: number) => {
        setSubjects(prev => prev.filter((_, i) => i !== index));
    };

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
                    {isPending ? <p>Loading...</p> : groupedClasses.length > 0 ? (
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
                                                    <TableHead>Subjects & Teachers</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {sections.map(section => (
                                                    <TableRow key={section.id}>
                                                        <TableCell className="font-medium">{section.section}</TableCell>
                                                        <TableCell>
                                                            {section.subjects && section.subjects.length > 0 ? (
                                                                <ul className="list-disc pl-5">
                                                                    {section.subjects.map((subj, i) => <li key={i}>{subj.subjectName} ({subj.teacherName})</li>)}
                                                                </ul>
                                                            ) : 'No subjects assigned'}
                                                        </TableCell>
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

            <Dialog open={isModalOpen} onOpenChange={(isOpen) => { if (!isOpen) setEditingClass(null); setIsModalOpen(isOpen)}}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingClass ? 'Edit Class' : 'Add New Class'}</DialogTitle>
                        <DialogDescription>
                           Enter the details for the class.
                        </DialogDescription>
                    </DialogHeader>
                    <form action={editingClass ? editFormAction : addFormAction}>
                        {editingClass && <input type="hidden" name="id" value={editingClass.id} />}
                        <input type="hidden" name="subjects" value={JSON.stringify(subjects)} />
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
                                <Label>Subjects & Teachers</Label>
                                <div className="space-y-2 rounded-md border p-2">
                                    {subjects.map((s, index) => (
                                        <div key={index} className="flex items-center justify-between text-sm p-1 bg-muted rounded-md">
                                            <span><strong>{s.subjectName}</strong> - {s.teacherName}</span>
                                            <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDeleteSubject(index)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                                        </div>
                                    ))}
                                    {subjects.length === 0 && <p className="text-xs text-muted-foreground text-center py-2">No subjects added yet.</p>}
                                </div>
                                {showAddSubject ? (
                                    <div className="flex items-end gap-2 p-2 border rounded-md">
                                        <div className="flex-grow space-y-1">
                                            <Label htmlFor="subject-name" className="text-xs">Subject Name</Label>
                                            <Input id="subject-name" value={currentSubject} onChange={e => setCurrentSubject(e.target.value)} />
                                        </div>
                                        <div className="flex-grow space-y-1">
                                            <Label htmlFor="teacher-id" className="text-xs">Teacher</Label>
                                            <Select value={currentTeacherId} onValueChange={setCurrentTeacherId}>
                                                <SelectTrigger><SelectValue placeholder="Select teacher" /></SelectTrigger>
                                                <SelectContent>
                                                     {staff.map((t) => <SelectItem key={t.id} value={t.id}>{t.firstName} {t.lastName}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <Button type="button" onClick={handleAddSubject}>Add</Button>
                                    </div>
                                ) : (
                                    <Button type="button" variant="outline" size="sm" onClick={() => setShowAddSubject(true)}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add Subject
                                    </Button>
                                )}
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


export default async function ManageClassPage() {
    const initialClasses = await getClasses();
    const staffDirectory = await getStaffDirectory();
    const initialStaff = staffDirectory.filter(s => s.role === 'Teacher');

    return <ManageClassContent initialClasses={initialClasses} initialStaff={initialStaff} />;
}
