
'use client';

import { useState, useTransition, useEffect, useActionState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Edit } from "lucide-react";
import type { Course, Faculty, StaffMember, LanguageConfig } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { addDepartmentAction, deleteDepartmentAction, saveStaffAction, deleteStaffAction, getAcademicsContent, getStaffDirectory, getLanguageConfig } from "@/lib/actions";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "../ui/textarea";


export function AcademicsPageClient({ initialDepartments }: { initialDepartments: Course[] }) {
    const [departments, setDepartments] = useState<Course[]>(initialDepartments);
    const [staffDirectory, setStaffDirectory] = useState<StaffMember[]>([]);
    const [isPending, startTransition] = useTransition();
    const [langConfig, setLangConfig] = useState<LanguageConfig | null>(null);

    const refreshData = () => {
        startTransition(async () => {
            const [updatedDepts, updatedStaff, langConf] = await Promise.all([
                getAcademicsContent(),
                getStaffDirectory(),
                getLanguageConfig(),
            ]);
            setDepartments(updatedDepts);
            setStaffDirectory(updatedStaff);
            setLangConfig(langConf);
        });
    };
    
    useEffect(() => {
        refreshData();
    }, []);

    // State for modals
    const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [currentDeptId, setCurrentDeptId] = useState<string | null>(null);
    const [editingStaff, setEditingStaff] = useState<Faculty | null>(null);
    const [deletingStaff, setDeletingStaff] = useState<Faculty | null>(null);
    const [staffFormData, setStaffFormData] = useState({ name: '', title: '', staffId: '' });
    const [fetchStaffName, setFetchStaffName] = useState(false);

    // Form states for server actions
    const [addDeptState, addDeptFormAction] = useActionState(addDepartmentAction, { message: '', errors: {} });
    
    useEffect(() => {
        if (addDeptState.message && !addDeptState.errors) {
            refreshData();
        }
    }, [addDeptState]);


    const handleDeleteDepartment = (deptId: string) => {
        startTransition(async () => {
            await deleteDepartmentAction(deptId);
            refreshData();
        });
    };

    // Staff Modal Functions
    const openAddStaffModal = (deptId: string) => {
        setCurrentDeptId(deptId);
        setEditingStaff(null);
        setStaffFormData({ name: '', title: '', staffId: '' });
        setFetchStaffName(false);
        setIsStaffModalOpen(true);
    };

    const openEditStaffModal = (deptId: string, staff: Faculty) => {
        setCurrentDeptId(deptId);
        setEditingStaff(staff);
        setStaffFormData({ name: staff.name, title: staff.title, staffId: '' });
        setFetchStaffName(false); // Can't fetch for existing staff editing
        setIsStaffModalOpen(true);
    };

    const handleStaffFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setStaffFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSaveStaff = async () => {
        if (!currentDeptId || (!staffFormData.name && !staffFormData.staffId) || !staffFormData.title) return;

        const formData = new FormData();
        formData.append('deptId', currentDeptId);
        formData.append('title', staffFormData.title);

        if (fetchStaffName && staffFormData.staffId) {
            formData.append('staffId', staffFormData.staffId);
        } else {
            formData.append('name', staffFormData.name);
        }

        if(editingStaff) {
            formData.append('originalName', editingStaff.name);
        }

        startTransition(async () => {
            await saveStaffAction(null, formData);
            refreshData();
            setIsStaffModalOpen(false);
        });
    };

    // Delete Alert Functions
    const openDeleteAlert = (deptId: string, staff: Faculty) => {
        setCurrentDeptId(deptId);
        setDeletingStaff(staff);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = () => {
        if (!currentDeptId || !deletingStaff) return;
        
        startTransition(async () => {
            await deleteStaffAction(currentDeptId, deletingStaff.name);
            refreshData();
            setIsDeleteAlertOpen(false);
            setDeletingStaff(null);
        });
    };
    
    const secondLanguageEnabled = langConfig?.enabled && langConfig.secondLanguage;
    const langKey = langConfig?.secondLanguage;
    const languageMap: Record<string, string> = {
        'hi': 'Hindi',
        'ta': 'Tamil',
        'ml': 'Malayalam',
    };
    const langName = secondLanguageEnabled ? languageMap[langConfig.secondLanguage as string] : '';

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Add New Department</CardTitle>
                    <CardDescription>Create a new department to be displayed on the academics page.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={addDeptFormAction} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Department Name {secondLanguageEnabled && '(English)'}</Label>
                                <Input id="title" name="title" placeholder="e.g., Department of History" />
                            </div>
                            {secondLanguageEnabled && (
                                <div className="space-y-2">
                                    <Label htmlFor={`title_${langKey}`}>Department Name ({langName})</Label>
                                    <Input id={`title_${langKey}`} name={`title_${langKey}`} />
                                </div>
                            )}
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="description">Department Description {secondLanguageEnabled && '(English)'}</Label>
                                <Textarea id="description" name="description" placeholder="A brief description of the department." />
                            </div>
                             {secondLanguageEnabled && (
                                <div className="space-y-2">
                                    <Label htmlFor={`description_${langKey}`}>Department Description ({langName})</Label>
                                    <Textarea id={`description_${langKey}`} name={`description_${langKey}`} />
                                </div>
                            )}
                        </div>
                        <Button type="submit" disabled={isPending}>
                            <PlusCircle className="mr-2 h-4 w-4" /> {isPending ? 'Adding...' : 'Add Department'}
                        </Button>
                    </form>
                     {addDeptState?.errors?.title && <p className="text-sm text-destructive mt-2">{addDeptState.errors.title.join(', ')}</p>}
                    {addDeptState?.errors?.description && <p className="text-sm text-destructive mt-2">{addDeptState.errors.description.join(', ')}</p>}
                </CardContent>
            </Card>

            <h2 className="text-xl font-bold font-headline">Existing Departments</h2>

            <Accordion type="single" collapsible className="w-full space-y-4" disabled={isPending}>
                {departments.map((course) => (
                    <AccordionItem key={course.id} value={course.id} className="border rounded-lg">
                        <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                           {course.title}
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0">
                           <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="font-medium">Description:</p>
                                    <p className="text-muted-foreground">{course.description}</p>
                                </div>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Faculty Members</CardTitle>
                                         <CardDescription>Manage staff for this department.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Name</TableHead>
                                                    <TableHead>Title (Standard & Section)</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {course.faculty && course.faculty.map((staff) => (
                                                    <TableRow key={staff.name}>
                                                        <TableCell className="font-medium">{staff.name}</TableCell>
                                                        <TableCell>{staff.title}</TableCell>
                                                        <TableCell className="text-right space-x-2">
                                                            <Button variant="ghost" size="icon" onClick={() => openEditStaffModal(course.id, staff)}>
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => openDeleteAlert(course.id, staff)}>
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                                {(!course.faculty || course.faculty.length === 0) && (
                                                    <TableRow>
                                                        <TableCell colSpan={3} className="text-center text-muted-foreground">No staff members found.</TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                    <CardFooter>
                                        <Button variant="outline" onClick={() => openAddStaffModal(course.id)}>
                                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Staff
                                        </Button>
                                    </CardFooter>
                                </Card>
                                 <div className="flex justify-end pt-4 border-t">
                                     <Button variant="destructive" onClick={() => handleDeleteDepartment(course.id)}>Delete Department</Button>
                                 </div>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            
            <Dialog open={isStaffModalOpen} onOpenChange={setIsStaffModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingStaff ? 'Edit Staff Member' : 'Add New Staff Member'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        {!editingStaff && (
                            <div className="flex items-center space-x-2">
                                <Checkbox id="fetch-staff" checked={fetchStaffName} onCheckedChange={(checked) => setFetchStaffName(checked as boolean)} />
                                <Label htmlFor="fetch-staff">Fetch from existing staff directory</Label>
                            </div>
                        )}
                        {fetchStaffName && !editingStaff ? (
                            <div className="space-y-2">
                                <Label htmlFor="staffId">Staff Member</Label>
                                <Select value={staffFormData.staffId} onValueChange={(value) => setStaffFormData(prev => ({ ...prev, staffId: value }))}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a staff member" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {staffDirectory.map(staff => (
                                            <SelectItem key={staff.id} value={staff.id}>
                                                {staff.firstName} {staff.lastName} ({staff.role})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="name">Staff Name</Label>
                                <Input id="name" value={staffFormData.name} onChange={handleStaffFormChange} />
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="title">Title (Standard & Section)</Label>
                            <Input id="title" value={staffFormData.title} onChange={handleStaffFormChange} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSaveStaff} disabled={isPending}>{isPending ? 'Saving...' : 'Save'}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This action cannot be undone. This will permanently delete the staff member
                           <span className="font-semibold"> {deletingStaff?.name}</span> from the department.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                            {isPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
