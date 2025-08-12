
"use client";

import { useState, useEffect } from 'react';
import { useActionState } from 'react';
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
import { PlusCircle, Copy } from 'lucide-react';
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
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useFormStatus } from 'react-dom';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            <PlusCircle className="mr-2 h-4 w-4" /> 
            {pending ? 'Adding Staff...' : 'Add Staff'}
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


export default function ManageTeachersPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();
    const [newTeacherCredentials, setNewTeacherCredentials] = useState<{ loginId: string; password: string } | null>(null);
    
    // State for controlled components in the form
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [loginId, setLoginId] = useState('');

    // Fetch initial staff data
    useEffect(() => {
        getStaffDirectory().then(setStaff);
    }, []);

    const [formState, formAction] = useActionState(addStaffMemberAction, {
        message: null,
        errors: null,
        newTeacherCredentials: null
    });

    useEffect(() => {
        if(formState.message) {
            if(formState.errors) {
                toast({ title: 'Error', description: formState.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: formState.message });
                setIsModalOpen(false);
                // Reset form state after successful submission
                setFirstName('');
                setLastName('');
                setLoginId('');
                getStaffDirectory().then(setStaff); // Re-fetch staff
                if (formState.newTeacherCredentials) {
                    setNewTeacherCredentials(formState.newTeacherCredentials);
                }
            }
        }
    }, [formState, toast]);
    
    const handleGenerateLoginId = () => {
        if (!firstName || !lastName) {
            toast({
                title: "Cannot Generate ID",
                description: "Please enter a first name and last name first.",
                variant: "destructive",
            });
            return;
        }
        const generatedId = `${firstName.toLowerCase().replace(/\s+/g, '')}.${lastName.toLowerCase().replace(/\s+/g, '')}`;
        setLoginId(generatedId);
    };

    const handleCopyToClipboard = () => {
        if (newTeacherCredentials) {
            const textToCopy = `Login ID: ${newTeacherCredentials.loginId}\nPassword: ${newTeacherCredentials.password}`;
            navigator.clipboard.writeText(textToCopy);
            toast({
                title: "Copied!",
                description: "Credentials copied to clipboard.",
            });
        }
    };


    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Staff Directory</CardTitle>
                            <CardDescription>A list of all current staff members.</CardDescription>
                        </div>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add New Staff
                            </Button>
                        </DialogTrigger>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Login ID</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Department</TableHead>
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
                                                <TableCell>{member.loginId}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{member.role}</Badge>
                                                </TableCell>
                                                <TableCell>{member.department}</TableCell>
                                                <TableCell>{member.contactNumber}</TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Staff</DialogTitle>
                        <DialogDescription>Enter the details for the new staff member.</DialogDescription>
                    </DialogHeader>
                    <form action={formAction}>
                        <div className="py-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input 
                                        id="firstName" 
                                        name="firstName" 
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="middleName">Middle Name</Label>
                                    <Input id="middleName" name="middleName" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input 
                                        id="lastName" 
                                        name="lastName" 
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                    <Input id="dateOfBirth" name="dateOfBirth" type="date" />
                                </div>
                                <div className="space-y-2">
                                     <div className="flex items-center justify-between">
                                        <Label htmlFor="loginId">Login ID</Label>
                                        <Button 
                                            type="button" 
                                            variant="link" 
                                            className="h-auto p-0 text-xs" 
                                            onClick={handleGenerateLoginId}
                                        >
                                            Generate Login Id
                                        </Button>
                                    </div>
                                    <Input 
                                        id="loginId" 
                                        name="loginId" 
                                        placeholder="Auto-generates, can be edited"
                                        value={loginId}
                                        onChange={(e) => setLoginId(e.target.value)}
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="gender">Gender</Label>
                                    <Select name="gender">
                                        <SelectTrigger id="gender"><SelectValue placeholder="Select Gender" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Male">Male</SelectItem>
                                            <SelectItem value="Female">Female</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="maritalStatus">Marital Status</Label>
                                    <Select name="maritalStatus">
                                        <SelectTrigger id="maritalStatus"><SelectValue placeholder="Select Status" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Single">Single</SelectItem>
                                            <SelectItem value="Married">Married</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="role">Role</Label>
                                    <Select name="role">
                                        <SelectTrigger id="role"><SelectValue placeholder="Select a role" /></SelectTrigger>
                                        <SelectContent>
                                            {schoolRoles.map(role => (
                                                <SelectItem key={role} value={role}>{role}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Input id="department" name="department" placeholder="e.g., Mathematics, Science" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="educationalQualification">Educational Qualification</Label>
                                <Input id="educationalQualification" name="educationalQualification" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                    <Input id="alternateContactNumber" name="alternateContactNumber" type="tel" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="experienceInYears">Experience (in years)</Label>
                                <Input id="experienceInYears" name="experienceInYears" type="number" />
                            </div>
                            <div className="border-t pt-4 mt-4">
                                <p className="text-sm font-semibold mb-2">Emergency Contact</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactName">Contact Name</Label>
                                        <Input id="emergencyContactName" name="emergencyContactName" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="emergencyContactNumber">Contact Number</Label>
                                        <Input id="emergencyContactNumber" name="emergencyContactNumber" type="tel" />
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

             <Dialog open={!!newTeacherCredentials} onOpenChange={() => setNewTeacherCredentials(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New Staff Profile Created!</DialogTitle>
                        <DialogDescription>
                            The following credentials have been generated for the new staff member.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="space-y-1">
                            <Label>Login ID</Label>
                            <p className="font-mono p-2 bg-muted rounded-md text-sm">{newTeacherCredentials?.loginId}</p>
                        </div>
                        <div className="space-y-1">
                            <Label>Password</Label>
                            <p className="font-mono p-2 bg-muted rounded-md text-sm">{newTeacherCredentials?.password}</p>
                        </div>
                    </div>
                    <DialogFooter className="sm:justify-between gap-2">
                        <Button onClick={handleCopyToClipboard} variant="secondary">
                            <Copy className="mr-2 h-4 w-4" /> Copy Credentials
                        </Button>
                        <Button onClick={() => setNewTeacherCredentials(null)}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
