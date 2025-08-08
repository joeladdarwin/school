
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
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

export default function ManageTeachersPage() {
    const [staff, setStaff] = useState<StaffMember[]>(mockStaffDirectory);
    const [newTeacherName, setNewTeacherName] = useState('');
    const [newTeacherRole, setNewTeacherRole] = useState('');
    const [newTeacherDept, setNewTeacherDept] = useState('');
    const { toast } = useToast();

    const handleAddTeacher = () => {
        if (!newTeacherName || !newTeacherRole || !newTeacherDept) {
            toast({
                title: 'Error',
                description: 'Please fill all the fields.',
                variant: 'destructive',
            });
            return;
        }

        const newTeacher: StaffMember = {
            id: `staff-${Date.now()}`,
            name: newTeacherName,
            role: newTeacherRole,
            department: newTeacherDept,
            contact: 'N/A', // Default contact
            avatar: `https://placehold.co/100x100.png`
        };

        setStaff(prev => [newTeacher, ...prev]);
        
        toast({
            title: 'Teacher Added',
            description: `${newTeacherName} has been added to the staff directory.`,
        });

        // Reset form
        setNewTeacherName('');
        setNewTeacherRole('');
        setNewTeacherDept('');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Teachers</h1>
                <p className="mt-1 text-muted-foreground">
                    Add new teachers to the school directory.
                </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                 <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Add New Teacher</CardTitle>
                        <CardDescription>Enter the details for the new staff member.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="teacherName">Teacher Name</Label>
                            <Input id="teacherName" placeholder="e.g., Jane Doe" value={newTeacherName} onChange={(e) => setNewTeacherName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacherRole">Role</Label>
                            <Input id="teacherRole" placeholder="e.g., Teacher, Lab Assistant" value={newTeacherRole} onChange={(e) => setNewTeacherRole(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="teacherDept">Department</Label>
                            <Input id="teacherDept" placeholder="e.g., Mathematics, Science" value={newTeacherDept} onChange={(e) => setNewTeacherDept(e.target.value)} />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button onClick={handleAddTeacher}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Teacher
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Staff Directory</CardTitle>
                        <CardDescription>A list of all current staff members.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[500px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Department</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {staff.map((member) => (
                                        <TableRow key={member.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={member.avatar} alt={member.name} />
                                                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span>{member.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{member.role}</Badge>
                                            </TableCell>
                                            <TableCell>{member.department}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
