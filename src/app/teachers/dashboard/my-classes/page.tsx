
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { mockTeacherClasses } from "@/lib/mock-data";
import type { TeacherClass, Unit } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, CheckCircle2, Calendar, Edit } from "lucide-react";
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

export default function MyClassesPage() {
    const [classes, setClasses] = useState<TeacherClass[]>(mockTeacherClasses);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUnit, setEditingUnit] = useState<{classId: string; unitName: string} | null>(null);
    const [selectedDateRange, setSelectedDateRange] = useState<DateRange | undefined>();

    const handleOpenModal = (classId: string, unit: Unit) => {
        setEditingUnit({ classId, unitName: unit.name });
        setSelectedDateRange({
            from: new Date(unit.plannedStartDate),
            to: new Date(unit.plannedEndDate),
        });
        setIsModalOpen(true);
    };

    const handleSaveChanges = () => {
        if (!editingUnit || !selectedDateRange?.from || !selectedDateRange?.to) return;

        setClasses(prevClasses => 
            prevClasses.map(c => {
                if (c.id === editingUnit.classId) {
                    return {
                        ...c,
                        units: c.units.map(u => 
                            u.name === editingUnit.unitName 
                                ? { 
                                    ...u, 
                                    plannedStartDate: format(selectedDateRange.from!, 'yyyy-MM-dd'),
                                    plannedEndDate: format(selectedDateRange.to!, 'yyyy-MM-dd')
                                  } 
                                : u
                        )
                    };
                }
                return c;
            })
        );
        setIsModalOpen(false);
        setEditingUnit(null);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">My Classes</h1>
                <p className="mt-1 text-muted-foreground">
                    View your assigned classes and curriculum units.
                </p>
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
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <BookOpen className="h-5 w-5" />
                                Syllabus Units
                            </CardTitle>
                            <CardDescription>Based on the Tamil Nadu board syllabus.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="space-y-4">
                                <TooltipProvider>
                                {teacherClass.units.map((unit, index) => {
                                    const unitStartDate = new Date(unit.plannedStartDate + 'T00:00:00');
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
                                                    <strong>Start:</strong> {format(new Date(unit.plannedStartDate), "MMM d, yyyy")}
                                                </div>
                                                 <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    <strong>End:</strong> {format(new Date(unit.plannedEndDate), "MMM d, yyyy")}
                                                </div>
                                                {isEditable && (
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button 
                                                                variant="ghost" 
                                                                size="icon" 
                                                                className="h-6 w-6 ml-2"
                                                                onClick={() => handleOpenModal(teacherClass.id, unit)}
                                                            >
                                                                <Edit className="h-3 w-3"/>
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Change Date</p>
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
                     </Card>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Change Unit Dates</DialogTitle>
                        <DialogDescription>
                            Select a new start and end date for "{editingUnit?.unitName}".
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 flex justify-center">
                        <CalendarPicker
                            mode="range"
                            selected={selectedDateRange}
                            onSelect={setSelectedDateRange}
                            className="rounded-md border"
                        />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSaveChanges}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
