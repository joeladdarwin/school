
"use client";

import { useState, useEffect, useActionState, ChangeEvent, useTransition } from 'react';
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
  DialogTrigger,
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
            {isEditing 
                ? (pending ? 'Saving...' : 'Save Changes')
                : (pending ? 'Adding Staff...' : 'Add Staff')
            }
        </Button>
    )
}

const schoolRoles = [
    "Principal",
    "Manager",
    "Accountant",
    "Teacher",
    "Librarian",
    "Lab Assistant",
    "Office Staff",
    "Sports Coach",
    "Counselor",
    "IT Administrator",
    "Support Staff"
];


export default function ManageStaffPage() {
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

    const fetchStaff = () => {
        getStaffDirectory().then(setStaff);
    }

    // Fetch initial staff data
    useEffect(() => {
        fetchStaff();
    }, []);

    const [formState, formAction] = useActionState(editingStaff ? updateStaffMemberAction : addStaffMemberAction, {
        message: null,
        errors: null,
    });
    
    const handleGenerateLoginId = () => {
        if(firstName && lastName) {
            const generatedId = `${firstName.toLowerCase()}.${lastName.charAt(0).toLowerCase()}`;
            setLoginId(generatedId);
        } else {
            toast({
                title: "Cannot Generate ID",
                description: "Please enter a first and last name to generate a Login ID.",
                variant: "destructive"
            });
        }
    };

    const handleGeneratePassword = () => {
        if (!dateOfBirth) {
            toast({ title: "Date of birth required", description: "Please enter a date of birth to generate a password.", variant: "destructive" });
            return;
        }
        setPassword(format(new Date(dateOfBirth), 'ddMMyyyy'));
    }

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
                fetchStaff(); // Refresh the list
            } else {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            }
            setIsDeleteAlertOpen(false);
            setStaffToDelete(null);
            setDeleteConfirmationText("");
        });
    };


    useEffect(() => {
        if(formState.message) {
            if(formState.errors || formState.message.includes('error') || formState.message.includes('Failed')) {
                toast({ title: 'Error', description: formState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: formState.message });
                setIsModalOpen(false);
                setEditingStaff(null);
                fetchStaff();
            }
        }
    }, [formState, toast]);

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Staff Directory</CardTitle>
                        <CardDescription>A list of all current staff members.</CardDescription>
                    </div>
                    <Button onClick={handleOpenAddModal}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add New Staff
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
                                    <TableHead>Department</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {staff.map((member) => {
                                    const fullName = [member.firstName, member.middleName, member.lastName].filter(Boolean).join(' ');
                                    return (
                                        <TableRow key={member.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={member.avatar} alt={fullName} />
                                                        <AvatarFallback>{member.firstName.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span>{fullName}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{member.email}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{member.role}</Badge>
                                            </TableCell>
                                            <TableCell>{member.department}</TableCell>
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
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingStaff ? 'Edit Staff Member' : 'Add New Staff'}</DialogTitle>
                        <DialogDescription>
                            {editingStaff ? 'Update the details for this staff member.' : 'Enter the details for the new staff member.'}
                        </DialogDescription>
                    </DialogHeader>
                    <form action={formAction}>
                        {editingStaff && <input type="hidden" name="id" value={editingStaff.id} />}
                        <div className="py-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" name="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="middleName">Middle Name</Label>
                                    <Input id="middleName" name="middleName" defaultValue={editingStaff?.middleName}/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" name="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                    <Input id="dateOfBirth" name="dateOfBirth" type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="gender">Gender</Label>
                                    <Select name="gender" defaultValue={editingStaff?.gender}>
                                        <SelectTrigger id="gender"><SelectValue placeholder="Select Gender" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Male">Male</SelectItem>
                                            <SelectItem value="Female">Female</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="maritalStatus">Marital Status</Label>
                                    <Select name="maritalStatus" defaultValue={editingStaff?.maritalStatus}>
                                        <SelectTrigger id="maritalStatus"><SelectValue placeholder="Select Status" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Single">Single</SelectItem>
                                            <SelectItem value="Married">Married</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role</Label>
                                    <Select name="role" defaultValue={editingStaff?.role}>
                                        <SelectTrigger id="role"><SelectValue placeholder="Select a role" /></SelectTrigger>
                                        <SelectContent>
                                            {schoolRoles.map(role => (
                                                <SelectItem key={role} value={role}>{role}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Input id="department" name="department" placeholder="e.g., Mathematics, Science" defaultValue={editingStaff?.department} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="educationalQualification">Educational Qualification</Label>
                                    <Input id="educationalQualification" name="educationalQualification" defaultValue={editingStaff?.educationalQualification}/>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" defaultValue={editingStaff?.contactNumber}/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                    <Input id="alternateContactNumber" name="alternateContactNumber" type="tel" defaultValue={editingStaff?.alternateContactNumber}/>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="experienceInYears">Experience (in years)</Label>
                                <Input id="experienceInYears" name="experienceInYears" type="number" defaultValue={editingStaff?.experienceInYears}/>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" placeholder="Used for notifications" defaultValue={editingStaff?.email}/>
                            </div>
                            
                            <div className="border-t pt-4 mt-4 space-y-4">
                                <p className="text-sm font-semibold mb-2">Login Credentials</p>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="loginId">Login ID</Label>
                                        {!editingStaff && (
                                            <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGenerateLoginId}>
                                                Generate
                                            </Button>
                                        )}
                                    </div>
                                    <Input id="loginId" name="loginId" value={loginId} readOnly={!!editingStaff} onChange={(e) => setLoginId(e.target.value)} />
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
                                    <Input id="password" name="password" type="password" placeholder={editingStaff ? "Leave blank to keep unchanged" : "Min. 6 characters"} value={password} onChange={(e) => setPassword(e.target.value)} />
                                </div>
                            </div>

                            <div className="border-t pt-4 mt-4">
                                <p className="text-sm font-semibold mb-2">Emergency Contact</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactName">Contact Name</Label>
                                        <Input id="emergencyContactName" name="emergencyContactName" defaultValue={editingStaff?.emergencyContactName}/>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactNumber">Contact Number</Label>
                                        <Input id="emergencyContactNumber" name="emergencyContactNumber" type="tel" defaultValue={editingStaff?.emergencyContactNumber}/>
                                    </div>
                                </div>
                            </div>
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
                            This action cannot be undone. This will move the staff member <span className="font-semibold">"{staffToDelete?.firstName} {staffToDelete?.lastName}"</span> to the 'oldstaff' archive and permanently delete their login access.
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
