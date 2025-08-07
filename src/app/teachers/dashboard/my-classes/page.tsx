
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { mockTeacherClasses } from "@/lib/mock-data";
import type { TeacherClass, Unit } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, CheckCircle2, Calendar, Edit, PlusCircle } from "lucide-react";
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

export default function MyClassesPage() {
    const [classes, setClasses] = useState<TeacherClass[]>(mockTeacherClasses);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUnit, setEditingUnit] = useState<{classId: string; unit: Unit, unitIndex: number} | null>(null);
    const [editingUnitName, setEditingUnitName] = useState("");
    const [selectedDateRange, setSelectedDateRange] = useState<DateRange | undefined>();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addingToClassId, setAddingToClassId] = useState<string | null>(null);
    const [newUnitName, setNewUnitName] = useState("");
    const [newUnitDateRange, setNewUnitDateRange] = useState<DateRange | undefined>();

    const [isAddClassModalOpen, setIsAddClassModalOpen] = useState(false);
    const [newClassName, setNewClassName] = useState("");
    const [newClassSubject, setNewClassSubject] = useState("");


    const handleOpenModal = (classId: string, unit: Unit, unitIndex: number) => {
        setEditingUnit({ classId, unit, unitIndex });
        setEditingUnitName(unit.name);
        setSelectedDateRange({
            from: new Date(unit.plannedStartDate + 'T00:00:00Z'),
            to: new Date(unit.plannedEndDate + 'T00:00:00Z'),
        });
        setIsModalOpen(true);
    };

    const handleSaveChanges = () => {
        if (!editingUnit || !selectedDateRange?.from || !selectedDateRange?.to || !editingUnitName) return;

        setClasses(prevClasses => 
            prevClasses.map(c => {
                if (c.id === editingUnit.classId) {
                    const updatedUnits = [...c.units];
                    updatedUnits[editingUnit.unitIndex] = {
                        name: editingUnitName,
                        plannedStartDate: format(selectedDateRange.from!, 'yyyy-MM-dd'),
                        plannedEndDate: format(selectedDateRange.to!, 'yyyy-MM-dd')
                    };
                    return { ...c, units: updatedUnits };
                }
                return c;
            })
        );
        setIsModalOpen(false);
        setEditingUnit(null);
    };

    const handleOpenAddModal = (classId: string) => {
        setAddingToClassId(classId);
        setIsAddModalOpen(true);
    };

    const handleAddUnit = () => {
        if (!addingToClassId || !newUnitName || !newUnitDateRange?.from || !newUnitDateRange?.to) return;

        const newUnit: Unit = {
            name: newUnitName,
            plannedStartDate: format(newUnitDateRange.from, 'yyyy-MM-dd'),
            plannedEndDate: format(newUnitDateRange.to, 'yyyy-MM-dd'),
        };

        setClasses(prevClasses =>
            prevClasses.map(c => {
                if (c.id === addingToClassId) {
                    const updatedClass = {
                        ...c,
                        units: [...c.units, newUnit],
                    };
                    updatedClass.totalUnits = updatedClass.units.length;
                    return updatedClass;
                }
                return c;
            })
        );

        setIsAddModalOpen(false);
        setNewUnitName("");
        setNewUnitDateRange(undefined);
    };
    
    const handleAddClass = () => {
        if (!newClassName || !newClassSubject) return;

        const newClass: TeacherClass = {
            id: `class-${Date.now()}`,
            name: newClassName,
            subject: newClassSubject,
            students: [],
            units: [],
            totalUnits: 0,
        };

        setClasses(prevClasses => [...prevClasses, newClass]);
        setIsAddClassModalOpen(false);
        setNewClassName("");
        setNewClassSubject("");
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
                  <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                     <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                        <span>{teacherClass.name} - {teacherClass.subject}</span>
                        {teacherClass.totalUnits && (
                            <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                <BookOpen className="h-4 w-4" />
                                {teacherClass.totalUnits} Total Units
                            </span>
                        )}
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-6 pt-0">
                     <Card>
                        <CardContent className="pt-6">
                           <div className="space-y-4">
                                <TooltipProvider>
                                {teacherClass.units.map((unit, index) => {
                                    const unitStartDate = startOfDay(new Date(unit.plannedStartDate + 'T00:00:00Z'));
                                    const today = startOfDay(new Date());
                                    const isEditable = unitStartDate >= today;

                                    return (
                                        <div key={index} className="p-4 bg-muted/50 rounded-md">
                                            <div className="flex items-center gap-3">
                                                <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                                                <span className="font-medium flex-grow">{unit.name}</span>
                                            </div>
                                            <div className="relative group flex items-center gap-4 text-xs text-muted-foreground mt-2 pl-8">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    <strong>Start:</strong> {format(new Date(unit.plannedStartDate + 'T00:00:00Z'), "MMM d, yyyy")}
                                                </div>
                                                 <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    <strong>End:</strong> {format(new Date(unit.plannedEndDate + 'T00:00:00Z'), "MMM d, yyyy")}
                                                </div>
                                                {isEditable && (
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-6 w-6 ml-2"
                                                                onClick={() => handleOpenModal(teacherClass.id, unit, index)}
                                                            >
                                                                <Edit className="h-3 w-3"/>
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Edit Unit</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                )}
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
                        <Button onClick={handleSaveChanges}>Save Changes</Button>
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
                        <Button onClick={handleAddUnit}>Add Unit</Button>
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
                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                           <Label htmlFor="class-name">Class Name</Label>
                           <Input id="class-name" placeholder="e.g., Std 9, C Section" value={newClassName} onChange={(e) => setNewClassName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="class-subject">Subject</Label>
                            <Input id="class-subject" placeholder="e.g., History" value={newClassSubject} onChange={(e) => setNewClassSubject(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleAddClass}>Add Class</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

