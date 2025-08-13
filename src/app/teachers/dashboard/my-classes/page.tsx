
'use client';

import { useState, useTransition, useEffect, useActionState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import type { TeacherClass, Unit } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, CheckCircle2, Calendar, Edit, PlusCircle, Trash2, Copy } from "lucide-react";
import { format, startOfDay } from "date-fns";
import { Button } from "@/components/ui/button";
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
import { Calendar as CalendarPicker } from "@/components/ui/calendar";
import type { DateRange } from "react-day-picker";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
    addClassSubjectAction,
    getClassSubjects,
    updateClassSubjectAction,
    deleteClassSubjectAction,
    updateSyllabusAction,
    getLoggedInTeacher
} from "@/lib/actions";

export default function MyClassesPage() {
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [teacher, setTeacher] = useState<{ id: string, name: string } | null>(null);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const refreshClasses = () => {
        if(teacher?.id) {
            startTransition(async () => {
                const fetchedClasses = await getClassSubjects(teacher.id);
                setClasses(fetchedClasses);
            });
        }
    };

    useEffect(() => {
        getLoggedInTeacher().then(t => {
            if(t) setTeacher({id: t.id, name: `${t.firstName} ${t.lastName}`});
        });
    }, []);

    useEffect(() => {
       refreshClasses();
    }, [teacher]);
    
    // Edit Unit State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUnit, setEditingUnit] = useState<{classId: string; unit: Unit, unitIndex: number} | null>(null);
    const [editingUnitName, setEditingUnitName] = useState("");
    const [selectedDateRange, setSelectedDateRange] = useState<DateRange | undefined>();

    // Add Unit State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addingToClassId, setAddingToClassId] = useState<string | null>(null);
    const [newUnitName, setNewUnitName] = useState("");
    const [newUnitDateRange, setNewUnitDateRange] = useState<DateRange | undefined>();
    
    // Add Class State
    const [isAddClassModalOpen, setIsAddClassModalOpen] = useState(false);
    const [addClassState, addClassFormAction] = useActionState(addClassSubjectAction, { message: null, errors: {} });
    
    // Edit Class State
    const [isEditClassModalOpen, setIsEditClassModalOpen] = useState(false);
    const [editingClass, setEditingClass] = useState<TeacherClass | null>(null);
    const [editClassState, editClassFormAction] = useActionState(updateClassSubjectAction, { message: null, errors: {} });

    // Delete Unit State
    const [isDeleteUnitModalOpen, setIsDeleteUnitModalOpen] = useState(false);
    const [deletingUnit, setDeletingUnit] = useState<{ classId: string; unitIndex: number; unitName: string; } | null>(null);

    // Delete Class State
    const [isDeleteClassModalOpen, setIsDeleteClassModalOpen] = useState(false);
    const [deletingClass, setDeletingClass] = useState<TeacherClass | null>(null);

    useEffect(() => {
        if (addClassState.message) {
            if (addClassState.errors && Object.keys(addClassState.errors).length > 0) {
                toast({ title: 'Error', description: addClassState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: addClassState.message });
                setIsAddClassModalOpen(false);
                refreshClasses();
            }
        }
    }, [addClassState]);
    
    useEffect(() => {
        if (editClassState.message) {
            if (editClassState.errors && Object.keys(editClassState.errors).length > 0) {
                toast({ title: 'Error', description: editClassState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success', description: editClassState.message });
                setIsEditClassModalOpen(false);
                refreshClasses();
            }
        }
    }, [editClassState]);


    const handleOpenModal = (classId: string, unit: Unit, unitIndex: number) => {
        setEditingUnit({ classId, unit, unitIndex });
        setEditingUnitName(unit.name);
        setSelectedDateRange({
            from: new Date(unit.plannedStartDate.replace(/-/g, '/')),
            to: new Date(unit.plannedEndDate.replace(/-/g, '/')),
        });
        setIsModalOpen(true);
    };

    const handleSaveChanges = () => {
        if (!editingUnit || !selectedDateRange?.from || !selectedDateRange?.to || !editingUnitName) return;

        startTransition(async () => {
             const updatedUnits = classes.find(c => c.id === editingUnit.classId)!.units.map((u, i) => 
                i === editingUnit.unitIndex ? { name: editingUnitName, plannedStartDate: format(selectedDateRange.from!, 'yyyy-MM-dd'), plannedEndDate: format(selectedDateRange.to!, 'yyyy-MM-dd') } : u
            );
            await updateSyllabusAction(editingUnit.classId, updatedUnits);
            refreshClasses();
            setIsModalOpen(false);
            setEditingUnit(null);
        });
    };

    const handleOpenAddModal = (classId: string) => {
        setAddingToClassId(classId);
        setNewUnitName("");
        setNewUnitDateRange(undefined);
        setIsAddModalOpen(true);
    };

    const handleAddUnit = () => {
        if (!addingToClassId || !newUnitName || !newUnitDateRange?.from || !newUnitDateRange?.to) return;

        const newUnit: Unit = {
            name: newUnitName,
            plannedStartDate: format(newUnitDateRange.from, 'yyyy-MM-dd'),
            plannedEndDate: format(newUnitDateRange.to, 'yyyy-MM-dd'),
        };
        
        startTransition(async () => {
            const currentClass = classes.find(c => c.id === addingToClassId);
            const updatedUnits = [...(currentClass?.units || []), newUnit];
            await updateSyllabusAction(addingToClassId, updatedUnits);
            refreshClasses();
            setIsAddModalOpen(false);
        });
    };
    
    const handleOpenEditClassModal = (teacherClass: TeacherClass) => {
        setEditingClass(teacherClass);
        setIsEditClassModalOpen(true);
    };

    const handleOpenDeleteUnitModal = (classId: string, unitIndex: number, unitName: string) => {
        setDeletingUnit({ classId, unitIndex, unitName });
        setIsDeleteUnitModalOpen(true);
    };

    const handleConfirmDeleteUnit = () => {
        if (!deletingUnit) return;
        
        startTransition(async () => {
            const currentClass = classes.find(c => c.id === deletingUnit.classId);
            if(currentClass) {
                const updatedUnits = currentClass.units.filter((_, index) => index !== deletingUnit.unitIndex);
                await updateSyllabusAction(deletingUnit.classId, updatedUnits);
                refreshClasses();
            }
            setIsDeleteUnitModalOpen(false);
            setDeletingUnit(null);
        });
    };

    const handleOpenDeleteClassModal = (teacherClass: TeacherClass) => {
        setDeletingClass(teacherClass);
        setIsDeleteClassModalOpen(true);
    };

    const handleConfirmDeleteClass = () => {
        if (!deletingClass) return;
        startTransition(async () => {
            await deleteClassSubjectAction(deletingClass.id);
            refreshClasses();
            setIsDeleteClassModalOpen(false);
            setDeletingClass(null);
        });
    };

    const handleCopyClass = (classToCopy: TeacherClass) => {
        if (!teacher) return;
        const formData = new FormData();
        formData.append('name', `${classToCopy.name} (Copy)`);
        formData.append('subject', classToCopy.subject);
        formData.append('teacherId', teacher.id);
        formData.append('teacherName', teacher.name);
        
        startTransition(() => {
            addClassFormAction(formData);
        })
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold font-headline">My Classes</h1>
                    <p className="mt-1 text-muted-foreground">
                        View your assigned classes and curriculum units.
                    </p>
                </div>
                 <Button onClick={() => setIsAddClassModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Class
                </Button>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {classes.map((teacherClass) => (
                <AccordionItem key={teacherClass.id} value={teacherClass.id} className="border rounded-lg bg-card">
                  <div className="flex items-center p-6">
                    <AccordionTrigger className="flex-grow text-lg font-semibold hover:no-underline pr-4">
                       <div className="flex-grow text-left">
                           <span>{teacherClass.name} - {teacherClass.subject}</span>
                           {teacherClass.units && teacherClass.units.length > 0 && (
                               <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md w-fit mt-2">
                                   <BookOpen className="h-4 w-4" />
                                   {teacherClass.units.length} Total Units
                               </span>
                           )}
                       </div>
                    </AccordionTrigger>
                    <div className="flex items-center gap-0.5 self-center">
                        <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => {e.stopPropagation(); handleCopyClass(teacherClass)}}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Copy Class</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => {e.stopPropagation(); handleOpenEditClassModal(teacherClass)}}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Edit Class</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={(e) => {e.stopPropagation(); handleOpenDeleteClassModal(teacherClass)}}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Delete Class</p>
                            </TooltipContent>
                        </Tooltip>
                        </TooltipProvider>
                    </div>
                  </div>
                  <AccordionContent className="p-6 pt-0">
                     <Card>
                        <CardContent className="pt-6">
                           <div className="space-y-4">
                                <TooltipProvider>
                                {teacherClass.units && teacherClass.units.map((unit, index) => {
                                    const unitStartDate = startOfDay(new Date(unit.plannedStartDate.replace(/-/g, '/')));
                                    const today = startOfDay(new Date());
                                    const isEditable = true; // Always editable now

                                    return (
                                        <div key={index} className="p-4 bg-muted/50 rounded-md">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-3">
                                                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                                                    <div>
                                                      <span className="font-medium">{unit.name}</span>
                                                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                                          <div className="flex items-center gap-1">
                                                              <Calendar className="h-3 w-3" />
                                                              <strong>Start:</strong> {format(new Date(unit.plannedStartDate + 'T00:00:00Z'), "MMM d, yyyy")}
                                                          </div>
                                                          <div className="flex items-center gap-1">
                                                              <Calendar className="h-3 w-3" />
                                                              <strong>End:</strong> {format(new Date(unit.plannedEndDate + 'T00:00:00Z'), "MMM d, yyyy")}
                                                          </div>
                                                      </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-0.5">
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-7 w-7"
                                                                onClick={() => handleOpenModal(teacherClass.id, unit, index)}
                                                            >
                                                                <Edit className="h-4 w-4"/>
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Edit Unit</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-7 w-7 text-destructive hover:text-destructive"
                                                                onClick={() => handleOpenDeleteUnitModal(teacherClass.id, index, unit.name)}
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Delete Unit</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                </TooltipProvider>
                           </div>
                        </CardContent>
                        <CardFooter>
                           <Button variant="outline" onClick={() => handleOpenAddModal(teacherClass.id)}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Syllabus
                            </Button>
                        </CardFooter>
                     </Card>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Syllabus Unit</DialogTitle>
                        <DialogDescription>
                            Update the unit name and planned dates.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                         <div className="space-y-2">
                           <Label htmlFor="edit-unit-name">Unit Name</Label>
                           <Input id="edit-unit-name" value={editingUnitName} onChange={(e) => setEditingUnitName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                             <Label>Planned Dates</Label>
                            <div className="flex justify-center">
                                <CalendarPicker
                                    mode="range"
                                    selected={selectedDateRange}
                                    onSelect={setSelectedDateRange}
                                    className="rounded-md border"
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSaveChanges} disabled={isPending}>{isPending ? "Saving..." : "Save Changes"}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Syllabus Unit</DialogTitle>
                        <DialogDescription>
                           Enter the details for the new unit.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                           <Label htmlFor="unit-name">Unit Name</Label>
                           <Input id="unit-name" value={newUnitName} onChange={(e) => setNewUnitName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Planned Dates</Label>
                             <div className="flex justify-center">
                                <CalendarPicker
                                    mode="range"
                                    selected={newUnitDateRange}
                                    onSelect={setNewUnitDateRange}
                                    className="rounded-md border"
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleAddUnit} disabled={isPending}>{isPending ? "Adding..." : "Add Unit"}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

             <Dialog open={isAddClassModalOpen} onOpenChange={setIsAddClassModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Class</DialogTitle>
                        <DialogDescription>
                           Enter the details for the new class you are teaching.
                        </DialogDescription>
                    </DialogHeader>
                    <form action={addClassFormAction} className="py-4 space-y-4">
                        <input type="hidden" name="teacherId" value={teacher?.id || ''} />
                        <input type="hidden" name="teacherName" value={teacher?.name || ''} />
                        <div className="space-y-2">
                           <Label htmlFor="class-name">Class Name</Label>
                           <Input id="class-name" name="name" placeholder="e.g., Std 9, C Section" />
                           {addClassState?.errors?.name && <p className="text-sm text-destructive">{addClassState.errors.name.join(', ')}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="class-subject">Subject</Label>
                            <Input id="class-subject" name="subject" placeholder="e.g., History" />
                            {addClassState?.errors?.subject && <p className="text-sm text-destructive">{addClassState.errors.subject.join(', ')}</p>}
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <Button type="submit" disabled={isPending}>{isPending ? "Adding..." : "Add Class"}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={isEditClassModalOpen} onOpenChange={setIsEditClassModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Class Details</DialogTitle>
                    </DialogHeader>
                     <form action={editClassFormAction} className="py-4 space-y-4">
                        <input type="hidden" name="id" value={editingClass?.id || ''} />
                        <div className="space-y-2">
                           <Label htmlFor="edit-class-name">Class Name</Label>
                           <Input id="edit-class-name" name="name" defaultValue={editingClass?.name} />
                           {editClassState?.errors?.name && <p className="text-sm text-destructive">{editClassState.errors.name.join(', ')}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-class-subject">Subject</Label>
                            <Input id="edit-class-subject" name="subject" defaultValue={editingClass?.subject} />
                             {editClassState?.errors?.subject && <p className="text-sm text-destructive">{editClassState.errors.subject.join(', ')}</p>}
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <Button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Changes"}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteUnitModalOpen} onOpenChange={setIsDeleteUnitModalOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the unit: <span className="font-semibold">"{deletingUnit?.unitName}"</span>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDeleteUnit} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                            {isPending ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={isDeleteClassModalOpen} onOpenChange={setIsDeleteClassModalOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the class <span className="font-semibold">"{deletingClass?.name} - {deletingClass?.subject}"</span> and all of its associated syllabus units.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDeleteClass} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                            {isPending ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

        </div>
    );
}
