
"use client";

import { useState, useEffect, useActionState } from 'react';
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
import { PlusCircle } from 'lucide-react';
import { getStaffDirectory, addStaffMemberAction } from '@/lib/actions';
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
import { useFormStatus } from 'react-dom';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            <PlusCircle className="mr-2 h-4 w-4" /> 
            {pending ? 'Adding Manager...' : 'Add Manager'}
        </Button>
    )
}

export default function ManageManagerPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();
    
    const fetchManagers = async () => {
        const allStaff = await getStaffDirectory();
        setStaff(allStaff.filter(s => s.role === 'Manager'));
    };

    useEffect(() => {
        fetchManagers();
    }, []);

    const [formState, formAction] = useActionState(addStaffMemberAction, {
        message: null,
        errors: null,
    });

    useEffect(() => {
        if(formState.message) {
            if(formState.errors && Object.keys(formState.errors).length > 0) {
                toast({ title: 'Validation Failed', description: formState.message, variant: 'destructive' });
            } else if (formState.message.toLowerCase().includes('error')) {
                toast({ title: 'Error', description: formState.message, variant: 'destructive' });
            }
            else {
                toast({ title: 'Success!', description: formState.message });
                setIsModalOpen(false);
                fetchManagers();
            }
        }
    }, [formState, toast]);

    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Manager Accounts</CardTitle>
                            <CardDescription>A list of all staff members with the Manager role.</CardDescription>
                        </div>
                        <Button onClick={() => setIsModalOpen(true)}>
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
                                        <TableHead>Contact</TableHead>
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
                                                <TableCell>{member.contactNumber}</TableCell>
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
                        <DialogTitle>Add New Manager</DialogTitle>
                        <DialogDescription>Enter the details for the new manager.</DialogDescription>
                    </DialogHeader>
                    <form action={formAction}>
                        {/* Hidden fields for default values */}
                        <input type="hidden" name="role" value="Manager" />
                        <input type="hidden" name="department" value="Administration" />
                        
                        <div className="py-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" name="firstName" required />
                                     {formState?.errors?.firstName && <p className="text-sm text-destructive">{formState.errors.firstName.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" name="lastName" required />
                                    {formState?.errors?.lastName && <p className="text-sm text-destructive">{formState.errors.lastName.join(', ')}</p>}
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="loginId">Login ID</Label>
                                <Input id="loginId" name="loginId" type="text" placeholder="A unique ID for login" required />
                                {formState?.errors?.loginId && <p className="text-sm text-destructive">{formState.errors.loginId.join(', ')}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" placeholder="Used for notifications" required />
                                    {formState?.errors?.email && <p className="text-sm text-destructive">{formState.errors.email.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input id="password" name="password" type="password" placeholder="Min. 6 characters" required/>
                                    {formState?.errors?.password && <p className="text-sm text-destructive">{formState.errors.password.join(', ')}</p>}
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                    <Input id="dateOfBirth" name="dateOfBirth" type="date" required/>
                                    {formState?.errors?.dateOfBirth && <p className="text-sm text-destructive">{formState.errors.dateOfBirth.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" required/>
                                    {formState?.errors?.contactNumber && <p className="text-sm text-destructive">{formState.errors.contactNumber.join(', ')}</p>}
                                </div>
                            </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="gender">Gender</Label>
                                    <Select name="gender" required>
                                        <SelectTrigger id="gender"><SelectValue placeholder="Select Gender" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Male">Male</SelectItem>
                                            <SelectItem value="Female">Female</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                     {formState?.errors?.gender && <p className="text-sm text-destructive">{formState.errors.gender.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="maritalStatus">Marital Status</Label>
                                    <Select name="maritalStatus" required>
                                        <SelectTrigger id="maritalStatus"><SelectValue placeholder="Select Status" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Single">Single</SelectItem>
                                            <SelectItem value="Married">Married</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {formState?.errors?.maritalStatus && <p className="text-sm text-destructive">{formState.errors.maritalStatus.join(', ')}</p>}
                                </div>
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-2">
                                    <Label htmlFor="educationalQualification">Educational Qualification</Label>
                                    <Input id="educationalQualification" name="educationalQualification" required/>
                                    {formState?.errors?.educationalQualification && <p className="text-sm text-destructive">{formState.errors.educationalQualification.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="experienceInYears">Experience (in years)</Label>
                                    <Input id="experienceInYears" name="experienceInYears" type="number" defaultValue="0" required/>
                                    {formState?.errors?.experienceInYears && <p className="text-sm text-destructive">{formState.errors.experienceInYears.join(', ')}</p>}
                                </div>
                            </div>

                             <div className="border-t pt-4 mt-4">
                                <p className="text-sm font-semibold mb-2">Emergency Contact</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactName">Contact Name</Label>
                                        <Input id="emergencyContactName" name="emergencyContactName" required/>
                                        {formState?.errors?.emergencyContactName && <p className="text-sm text-destructive">{formState.errors.emergencyContactName.join(', ')}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactNumber">Contact Number</Label>
                                        <Input id="emergencyContactNumber" name="emergencyContactNumber" type="tel" required/>
                                        {formState?.errors?.emergencyContactNumber && <p className="text-sm text-destructive">{formState.errors.emergencyContactNumber.join(', ')}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Cancel</Button>
                            </DialogClose>
                            <SubmitButton />
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
