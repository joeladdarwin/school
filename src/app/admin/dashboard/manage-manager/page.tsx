

"use client";

import { useState, useEffect, useActionState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { getStaffDirectory, addStaffMemberAction, updateStaffMemberAction, deleteStaffMemberAction } from '@/lib/actions';
import type { StaffMember } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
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
import { useFormStatus } from 'react-dom';
import { format, parse } from 'date-fns';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';


const staffMemberSchema = z.object({
    id: z.string().optional(),
    loginId: z.string().min(1, "Login ID is required"),
    password: z.string().optional(),
    firstName: z.string().min(1, "First name is required"),
    middleName: z.string().optional(),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email."),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(['Male', 'Female', 'Other'], { required_error: "Gender is required" }),
    maritalStatus: z.enum(['Single', 'Married', 'Other'], { required_error: "Marital status is required" }),
    role: z.string().min(1, "Role is required"),
    educationalQualification: z.string().min(1, "Qualification is required"),
    contactNumber: z.string().min(1, "Contact number is required"),
    alternateContactNumber: z.string().optional(),
    department: z.string().min(1, "Department is required"),
    experienceInYears: z.coerce.number().min(0, "Experience must be a positive number"),
    emergencyContactName: z.string().min(1, "Emergency contact name is required"),
    emergencyContactNumber: z.string().min(1, "Emergency contact number is required"),
});

type StaffFormData = z.infer<typeof staffMemberSchema>;


function StaffForm({ editingStaff, onFormSubmit, onFormCancel }: { editingStaff: StaffMember | null, onFormSubmit: (data: FormData) => void, onFormCancel: () => void }) {
    const { register, handleSubmit, formState: { errors }, setValue, watch, control } = useForm<StaffFormData>({
        resolver: zodResolver(staffMemberSchema),
        defaultValues: editingStaff ? {
            ...editingStaff,
            dateOfBirth: editingStaff.dateOfBirth ? format(parse(editingStaff.dateOfBirth, 'yyyy-MM-dd', new Date()), 'yyyy-MM-dd') : '',
            experienceInYears: editingStaff.experienceInYears || 0,
        } : {
            role: 'Manager',
            department: 'Administration',
            gender: undefined,
            maritalStatus: undefined,
        },
        mode: 'onChange'
    });
    
    const { isSubmitting } = useFormState({ control });
    const { toast } = useToast();

    const firstName = watch("firstName");
    const lastName = watch("lastName");
    const dateOfBirth = watch("dateOfBirth");
    
    const handleGenerateLoginId = () => {
        if (firstName && lastName) {
            const generatedId = `${firstName.toLowerCase()}.${lastName.charAt(0).toLowerCase()}`;
            setValue("loginId", generatedId, { shouldValidate: true });
        } else {
            toast({ title: "Cannot Generate ID", description: "Please enter a first and last name.", variant: "destructive" });
        }
    };

    const handleGeneratePassword = () => {
        const lower = 'abcdefghijklmnopqrstuvwxyz';
        const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const specials = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        const allChars = lower + upper + numbers + specials;
        
        let password = '';
        // Ensure at least one of each character type
        password += lower[Math.floor(Math.random() * lower.length)];
        password += upper[Math.floor(Math.random() * upper.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += specials[Math.floor(Math.random() * specials.length)];
        
        // Fill the rest of the password
        for (let i = 4; i < 8; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }
        
        // Shuffle the password to make it more random
        const shuffledPassword = password.split('').sort(() => 0.5 - Math.random()).join('');

        setValue("password", shuffledPassword, { shouldValidate: true });
    };
    
    const processSubmit = (data: StaffFormData) => {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });
        onFormSubmit(formData);
    }

    return (
        <form onSubmit={handleSubmit(processSubmit)}>
             <input type="hidden" {...register("id")} />
             <input type="hidden" {...register("role")} />
             <input type="hidden" {...register("department")} />
            <div className="py-4 space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" {...register("firstName")} className={cn(errors.firstName && "border-destructive")} />
                        {errors.firstName && <p className="text-sm text-destructive">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" {...register("lastName")} className={cn(errors.lastName && "border-destructive")} />
                        {errors.lastName && <p className="text-sm text-destructive">{errors.lastName.message}</p>}
                    </div>
                </div>
                 <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Used for notifications" {...register("email")} className={cn(errors.email && "border-destructive")} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} className={cn(errors.dateOfBirth && "border-destructive")} />
                        {errors.dateOfBirth && <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>}
                    </div>
                     <div className="space-y-1">
                        <Label htmlFor="gender">Gender</Label>
                        <Controller name="gender" control={control} render={({ field }) => (
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className={cn(errors.gender && "border-destructive")}><SelectValue placeholder="Select Gender" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        )} />
                        {errors.gender && <p className="text-sm text-destructive">{errors.gender.message}</p>}
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <Label htmlFor="contactNumber">Contact Number</Label>
                        <Input id="contactNumber" {...register("contactNumber")} className={cn(errors.contactNumber && "border-destructive")} />
                        {errors.contactNumber && <p className="text-sm text-destructive">{errors.contactNumber.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="educationalQualification">Educational Qualification</Label>
                        <Input id="educationalQualification" {...register("educationalQualification")} className={cn(errors.educationalQualification && "border-destructive")} />
                        {errors.educationalQualification && <p className="text-sm text-destructive">{errors.educationalQualification.message}</p>}
                    </div>
                </div>
                <div className="border-t pt-4 mt-4 space-y-4">
                    <p className="text-sm font-semibold mb-2">Login Credentials</p>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="loginId">Login ID</Label>
                            {!editingStaff && (
                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGenerateLoginId}>
                                    Generate
                                </Button>
                            )}
                        </div>
                        <Input id="loginId" {...register("loginId")} readOnly={!!editingStaff} className={cn(errors.loginId && "border-destructive")} />
                        {errors.loginId && <p className="text-sm text-destructive">{errors.loginId.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            {!editingStaff && (
                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGeneratePassword}>
                                    Generate
                                </Button>
                            )}
                        </div>
                        <Input id="password" {...register("password")} placeholder={editingStaff ? "Leave blank to keep unchanged" : "Min. 6 characters"} />
                        {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                    </div>
                </div>
                 {/* Hidden fields */}
                <input type="hidden" {...register("middleName")} value={editingStaff?.middleName || ""} />
                <input type="hidden" {...register("maritalStatus")} value={editingStaff?.maritalStatus || "Single"} />
                <input type="hidden" {...register("alternateContactNumber")} value={editingStaff?.alternateContactNumber || ""} />
                <input type="hidden" {...register("experienceInYears")} value={editingStaff?.experienceInYears || 0} />
                <input type="hidden" {...register("emergencyContactName")} value={editingStaff?.emergencyContactName || "N/A"} />
                <input type="hidden" {...register("emergencyContactNumber")} value={editingStaff?.emergencyContactNumber || "0000000000"} />
            </div>
            <DialogFooter>
                <Button variant="outline" type="button" onClick={onFormCancel}>Cancel</Button>
                 <Button type="submit" disabled={isSubmitting}>
                    {editingStaff 
                        ? (isSubmitting ? 'Saving...' : 'Save Changes')
                        : (isSubmitting ? 'Adding Manager...' : 'Add Manager')
                    }
                </Button>
            </DialogFooter>
        </form>
    );
}


export default function ManageManagerPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
    const { toast } = useToast();
    
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [staffToDelete, setStaffToDelete] = useState<StaffMember | null>(null);
    const [deleteConfirmationText, setDeleteConfirmationText] = useState("");
    
    const [isFetchPending, startFetchTransition] = useTransition();
    const [isActionPending, startActionTransition] = useTransition();

    const fetchManagers = () => {
        startFetchTransition(async () => {
            const allStaff = await getStaffDirectory();
            setStaff(allStaff.filter(s => s.role === 'Manager'));
        });
    };

    useEffect(() => {
        fetchManagers();
    }, []);
    
    const handleFormSubmit = (formData: FormData) => {
        startActionTransition(async () => {
            const action = editingStaff ? updateStaffMemberAction : addStaffMemberAction;
            const result = await action(null, formData);
            if (result.errors) {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: result.message });
                setIsModalOpen(false);
                setEditingStaff(null);
                fetchManagers();
            }
        });
    };

    const handleOpenAddModal = () => {
        setEditingStaff(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (staffMember: StaffMember) => {
        setEditingStaff(staffMember);
        setIsModalOpen(true);
    };

    const handleOpenDeleteModal = (staffMember: StaffMember) => {
        setStaffToDelete(staffMember);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = () => {
        if (!staffToDelete) return;

        startActionTransition(async () => {
            const result = await deleteStaffMemberAction(staffToDelete.id, staffToDelete.loginId);
            if (result.success) {
                toast({ title: 'Success', description: result.message });
                fetchManagers();
            } else {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            }
            setIsDeleteAlertOpen(false);
            setStaffToDelete(null);
            setDeleteConfirmationText("");
        });
    };


    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Manager Accounts</CardTitle>
                            <CardDescription>A list of all staff members with the Manager role.</CardDescription>
                        </div>
                        <Button onClick={handleOpenAddModal}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Manager
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                     {isFetchPending ? (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">Loading managers...</TableCell>
                                        </TableRow>
                                    ) : staff.map((member) => {
                                        const fullName = [member.firstName, member.middleName, member.lastName].filter(Boolean).join(' ');
                                        return (
                                            <TableRow key={member.id || member.loginId}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={member.avatar} alt={fullName} />
                                                            <AvatarFallback>{member.firstName ? member.firstName.charAt(0) : 'M'}</AvatarFallback>
                                                        </Avatar>
                                                        <span>{fullName}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{member.email}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{member.role}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Button variant="ghost" size="icon" onClick={() => handleOpenEditModal(member)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleOpenDeleteModal(member)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                     {!isFetchPending && staff.length === 0 && (
                                         <TableRow>
                                            <TableCell colSpan={4} className="text-center h-24">No managers created yet.</TableCell>
                                        </TableRow>
                                     )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingStaff ? "Edit Manager" : "Add New Manager"}</DialogTitle>
                        <DialogDescription>
                            {editingStaff ? "Update the details for this manager." : "Enter the details for the new manager."}
                        </DialogDescription>
                    </DialogHeader>
                    <StaffForm 
                        editingStaff={editingStaff} 
                        onFormSubmit={handleFormSubmit}
                        onFormCancel={() => setIsModalOpen(false)}
                    />
                </DialogContent>
            </Dialog>
            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will move the manager <span className="font-semibold">"{staffToDelete?.firstName} {staffToDelete?.lastName}"</span> to the 'oldstaff' archive and permanently delete their login access.
                            <br/><br/>
                            To confirm, please type <strong className="text-destructive">DELETE</strong> in the box below.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                     <Input
                        type="text"
                        value={deleteConfirmationText}
                        onChange={(e) => setDeleteConfirmationText(e.target.value)}
                        placeholder="Type DELETE to confirm"
                    />
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setDeleteConfirmationText("")}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={deleteConfirmationText !== 'DELETE' || isActionPending}
                            className="bg-destructive hover:bg-destructive/90"
                        >
                            {isActionPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
