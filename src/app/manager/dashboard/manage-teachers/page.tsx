
"use client";

import { useState, useEffect } from 'react';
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
import { mockStaffDirectory } from '@/lib/mock-data';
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

export default function ManageTeachersPage() {
    const [staff, setStaff] = useState<StaffMember[]>(mockStaffDirectory);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();
    const [newTeacherCredentials, setNewTeacherCredentials] = useState<{ loginId: string; password: string } | null>(null);


    // Form state
    const [formData, setFormData] = useState({
        loginId: '',
        firstName: '',
        middleName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        maritalStatus: '',
        role: '',
        educationalQualification: '',
        contactNumber: '',
        alternateContactNumber: '',
        department: '',
        experienceInYears: '',
        emergencyContactName: '',
        emergencyContactNumber: '',
    });

    useEffect(() => {
        const { firstName, lastName, dateOfBirth } = formData;
        if (firstName && lastName && dateOfBirth) {
            const dob = new Date(dateOfBirth);
            const day = String(dob.getDate()).padStart(2, '0');
            const month = String(dob.getMonth() + 1).padStart(2, '0');
            const suggestedLogin = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${day}${month}`;
            setFormData(prev => ({ ...prev, loginId: suggestedLogin }));
        }
    }, [formData.firstName, formData.lastName, formData.dateOfBirth]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id: string, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const resetForm = () => {
        setFormData({
            loginId: '',
            firstName: '',
            middleName: '',
            lastName: '',
            dateOfBirth: '',
            gender: '',
            maritalStatus: '',
            role: '',
            educationalQualification: '',
            contactNumber: '',
            alternateContactNumber: '',
            department: '',
            experienceInYears: '',
            emergencyContactName: '',
            emergencyContactNumber: '',
        });
    };

    const handleAddTeacher = () => {
        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.role || !formData.department || !formData.dateOfBirth || !formData.gender || !formData.maritalStatus || !formData.loginId) {
            toast({
                title: 'Error',
                description: 'Please fill all the required fields.',
                variant: 'destructive',
            });
            return;
        }

        const newTeacher: StaffMember = {
            id: `staff-${Date.now()}`,
            loginId: formData.loginId,
            firstName: formData.firstName,
            middleName: formData.middleName,
            lastName: formData.lastName,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender as 'Male' | 'Female' | 'Other',
            maritalStatus: formData.maritalStatus as 'Single' | 'Married' | 'Other',
            role: formData.role,
            educationalQualification: formData.educationalQualification,
            contactNumber: formData.contactNumber,
            alternateContactNumber: formData.alternateContactNumber,
            department: formData.department,
            experienceInYears: Number(formData.experienceInYears) || 0,
            emergencyContactName: formData.emergencyContactName,
            emergencyContactNumber: formData.emergencyContactNumber,
            avatar: `https://placehold.co/100x100.png`
        };

        setStaff(prev => [newTeacher, ...prev]);
        
        // Prepare credentials for the confirmation dialog
        setNewTeacherCredentials({ loginId: newTeacher.loginId, password: 'password123' });

        // Reset form and close modal
        resetForm();
        setIsModalOpen(false);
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
                                <PlusCircle className="mr-2 h-4 w-4" /> Add New Teacher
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
                        <DialogTitle>Add New Teacher</DialogTitle>
                        <DialogDescription>Enter the details for the new staff member.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" value={formData.firstName} onChange={handleInputChange} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="middleName">Middle Name</Label>
                                <Input id="middleName" value={formData.middleName} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" value={formData.lastName} onChange={handleInputChange} />
                            </div>
                        </div>
                        
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                <Input id="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleInputChange} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="loginId">Suggested Login ID</Label>
                                <Input id="loginId" value={formData.loginId} readOnly />
                            </div>
                         </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="gender">Gender</Label>
                                <Select value={formData.gender} onValueChange={(value) => handleSelectChange('gender', value)}>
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
                                <Select value={formData.maritalStatus} onValueChange={(value) => handleSelectChange('maritalStatus', value)}>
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
                                <Input id="role" placeholder="e.g., Teacher, Lab Assistant" value={formData.role} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="department">Department</Label>
                                <Input id="department" placeholder="e.g., Mathematics, Science" value={formData.department} onChange={handleInputChange} />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="educationalQualification">Educational Qualification</Label>
                            <Input id="educationalQualification" value={formData.educationalQualification} onChange={handleInputChange} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="contactNumber">Contact Number</Label>
                                <Input id="contactNumber" type="tel" value={formData.contactNumber} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                <Input id="alternateContactNumber" type="tel" value={formData.alternateContactNumber} onChange={handleInputChange} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="experienceInYears">Experience (in years)</Label>
                            <Input id="experienceInYears" type="number" value={formData.experienceInYears} onChange={handleInputChange} />
                        </div>
                        <div className="border-t pt-4 mt-4">
                             <p className="text-sm font-semibold mb-2">Emergency Contact</p>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="emergencyContactName">Contact Name</Label>
                                    <Input id="emergencyContactName" value={formData.emergencyContactName} onChange={handleInputChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="emergencyContactNumber">Contact Number</Label>
                                    <Input id="emergencyContactNumber" type="tel" value={formData.emergencyContactNumber} onChange={handleInputChange} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleAddTeacher}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Teacher
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

             <Dialog open={!!newTeacherCredentials} onOpenChange={() => setNewTeacherCredentials(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New Teacher Profile Created!</DialogTitle>
                        <DialogDescription>
                            The following credentials have been generated for the new teacher.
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

    