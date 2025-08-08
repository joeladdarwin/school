
"use client";

import { useState } from 'react';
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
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

    // Form state
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        role: '',
        educationalQualification: '',
        contactNumber: '',
        alternateContactNumber: '',
        department: '',
        experienceInYears: '',
        emergencyContactName: '',
        emergencyContactNumber: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const resetForm = () => {
        setFormData({
            firstName: '',
            middleName: '',
            lastName: '',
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
        if (!formData.firstName || !formData.lastName || !formData.role || !formData.department) {
            toast({
                title: 'Error',
                description: 'Please fill all the required fields.',
                variant: 'destructive',
            });
            return;
        }

        const newTeacher: StaffMember = {
            id: `staff-${Date.now()}`,
            firstName: formData.firstName,
            middleName: formData.middleName,
            lastName: formData.lastName,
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
        
        toast({
            title: 'Teacher Added',
            description: `${formData.firstName} ${formData.lastName} has been added to the staff directory.`,
        });

        // Reset form and close modal
        resetForm();
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Teachers</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new teachers to the school directory.
                </p>
            </div>
            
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
        </div>
    );
}
