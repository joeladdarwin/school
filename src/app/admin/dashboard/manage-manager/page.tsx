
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
import { format } from 'date-fns';


function SubmitButton({ isEditing }: { isEditing: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            <PlusCircle className="mr-2 h-4 w-4" /> 
            {isEditing ? (pending ? 'Saving...' : 'Save Changes') : (pending ? 'Adding Manager...' : 'Add Manager')}
        </Button>
    )
}

export default function ManageManagerPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
    const { toast } = useToast();
    
    // State for controlled components in the form
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');

    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [staffToDelete, setStaffToDelete] = useState<StaffMember | null>(null);
    const [deleteConfirmationText, setDeleteConfirmationText] = useState("");
    const [isPending, startTransition] = useTransition();

    const fetchManagers = async () => {
        startTransition(async () => {
            const allStaff = await getStaffDirectory();
            setStaff(allStaff.filter(s => s.role === 'Manager'));
        });
    };

    useEffect(() => {
        fetchManagers();
    }, []);

    const actionToUse = editingStaff ? updateStaffMemberAction : addStaffMemberAction;
    const [formState, formAction] = useActionState(actionToUse, { message: null, errors: null });

    useEffect(() => {
        if(formState.message) {
            if(formState.errors && Object.keys(formState.errors).length > 0) {
                toast({ title: 'Validation Failed', description: formState.message, variant: 'destructive' });
            } else if (formState.message.toLowerCase().includes('error') || formState.message.toLowerCase().includes('failed')) {
                toast({ title: 'Error', description: formState.message, variant: 'destructive' });
            }
            else {
                toast({ title: 'Success!', description: formState.message });
                setIsModalOpen(false);
                setEditingStaff(null);
                fetchManagers();
            }
        }
    }, [formState, toast]);

    const handleOpenAddModal = () => {
        setEditingStaff(null);
        setFirstName('');
        setLastName('');
        setLoginId('');
        setPassword('');
        setDateOfBirth('');
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (staffMember: StaffMember) => {
        setEditingStaff(staffMember);
        setFirstName(staffMember.firstName);
        setLastName(staffMember.lastName);
        setLoginId(staffMember.loginId);
        setDateOfBirth(staffMember.dateOfBirth);
        setPassword('');
        setIsModalOpen(true);
    };

    const handleOpenDeleteModal = (staffMember: StaffMember) => {
        setStaffToDelete(staffMember);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = () => {
        if (!staffToDelete) return;

        startTransition(async () => {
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

    const handleGenerateLoginId = () => {
        if (!firstName || !lastName) {
            toast({ title: "Name required", description: "Please enter a first and last name to generate a Login ID.", variant: "destructive" });
            return;
        }
        setLoginId(`${firstName.toLowerCase()}.${lastName.charAt(0).toLowerCase()}`);
    }

    const handleGeneratePassword = () => {
        if (!dateOfBirth) {
            toast({ title: "Date of birth required", description: "Please enter a date of birth to generate a password.", variant: "destructive" });
            return;
        }
        setPassword(format(new Date(dateOfBirth), 'ddMMyyyy'));
    }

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
                                    {staff.map((member) => {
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
                                     {staff.length === 0 && (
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
                    <form action={formAction}>
                        {editingStaff && <input type="hidden" name="id" value={editingStaff.id} />}
                        <input type="hidden" name="role" value="Manager" />
                        <input type="hidden" name="department" value="Administration" />
                        
                        <div className="py-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" name="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                                     {formState?.errors?.firstName && <p className="text-sm text-destructive">{formState.errors.firstName.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" name="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                                    {formState?.errors?.lastName && <p className="text-sm text-destructive">{formState.errors.lastName.join(', ')}</p>}
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" placeholder="Used for notifications" defaultValue={editingStaff?.email} required />
                                    {formState?.errors?.email && <p className="text-sm text-destructive">{formState.errors.email.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" defaultValue={editingStaff?.contactNumber} required/>
                                    {formState?.errors?.contactNumber && <p className="text-sm text-destructive">{formState.errors.contactNumber.join(', ')}</p>}
                                </div>
                            </div>

                             <div className="space-y-2">
                                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                <Input id="dateOfBirth" name="dateOfBirth" type="date" value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} required/>
                                {formState?.errors?.dateOfBirth && <p className="text-sm text-destructive">{formState.errors.dateOfBirth.join(', ')}</p>}
                            </div>
                            
                            <div className="border-t pt-4 space-y-4">
                                <p className="text-sm font-medium">Login Credentials</p>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="loginId">Login ID</Label>
                                        {!editingStaff && (
                                            <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGenerateLoginId}>
                                                Generate
                                            </Button>
                                        )}
                                    </div>
                                    <Input id="loginId" name="loginId" type="text" placeholder="A unique ID for login" value={loginId} onChange={(e) => setLoginId(e.target.value)} readOnly={!!editingStaff} required />
                                    {formState?.errors?.loginId && <p className="text-sm text-destructive">{formState.errors.loginId.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password">Password</Label>
                                        {!editingStaff && (
                                            <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGeneratePassword}>
                                                Generate
                                            </Button>
                                        )}
                                    </div>
                                    <Input id="password" name="password" type="text" placeholder={editingStaff ? "Leave blank to keep unchanged" : "Min. 6 characters"} value={password} onChange={e => setPassword(e.target.value)} />
                                    {formState?.errors?.password && <p className="text-sm text-destructive">{formState.errors.password.join(', ')}</p>}
                                </div>
                            </div>

                             {/* These fields are required by schema but not primary for manager role */}
                             <input type="hidden" name="gender" value={editingStaff?.gender || "Other"} />
                             <input type="hidden" name="maritalStatus" value={editingStaff?.maritalStatus || "Other"} />
                             <input type="hidden" name="educationalQualification" value={editingStaff?.educationalQualification || "N/A"} />
                             <input type="hidden" name="experienceInYears" value={editingStaff?.experienceInYears || 0} />
                             <input type="hidden" name="emergencyContactName" value={editingStaff?.emergencyContactName || "N/A"} />
                             <input type="hidden" name="emergencyContactNumber" value={editingStaff?.emergencyContactNumber || "N/A"} />
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <SubmitButton isEditing={!!editingStaff} />
                        </DialogFooter>
                    </form>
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
                            disabled={deleteConfirmationText !== 'DELETE' || isPending}
                            className="bg-destructive hover:bg-destructive/90"
                        >
                            {isPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
