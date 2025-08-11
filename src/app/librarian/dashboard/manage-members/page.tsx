
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockStaffDirectory, mockTeacherClasses } from '@/lib/mock-data';
import type { Student, StaffMember } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function ManageMembersPage() {
    const [searchTerm, setSearchTerm] = useState('');
    
    const allStudents = useMemo(() => {
        return mockTeacherClasses.flatMap(c => 
            c.students.map(s => ({ ...s, className: c.name }))
        ).sort((a, b) => a.name.localeCompare(b.name));
    }, []);

    const allStaff = useMemo(() => {
        return mockStaffDirectory.sort((a,b) => `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`));
    }, []);

    const filteredStudents = useMemo(() => {
        return allStudents.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [allStudents, searchTerm]);

    const filteredStaff = useMemo(() => {
        const searchLower = searchTerm.toLowerCase();
        return allStaff.filter(s => 
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchLower) ||
            s.department.toLowerCase().includes(searchLower)
        );
    }, [allStaff, searchTerm]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Members</h1>
                <p className="mt-1 text-muted-foreground">
                    View library members and their details.
                </p>
            </div>
            
            <Tabs defaultValue="students" className="w-full">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                    <TabsList>
                        <TabsTrigger value="students">Students</TabsTrigger>
                        <TabsTrigger value="staff">Staff</TabsTrigger>
                    </TabsList>
                    <Input
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full sm:w-64"
                    />
                </div>

                <TabsContent value="students">
                    <Card>
                        <CardHeader>
                            <CardTitle>Student Members</CardTitle>
                            <CardDescription>A list of all students enrolled in the school.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="overflow-x-auto max-h-[600px]">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Class</TableHead>
                                            <TableHead>Roll No.</TableHead>
                                            <TableHead>Membership Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell className="font-medium">{student.name}</TableCell>
                                                <TableCell>{student.className}</TableCell>
                                                <TableCell>{student.rollNumber}</TableCell>
                                                <TableCell><Badge variant="secondary">Active</Badge></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="staff">
                    <Card>
                        <CardHeader>
                            <CardTitle>Staff Members</CardTitle>
                            <CardDescription>A list of all staff members in the school.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="overflow-x-auto max-h-[600px]">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Department</TableHead>
                                            <TableHead>Role</TableHead>
                                            <TableHead>Membership Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredStaff.map((staff) => (
                                            <TableRow key={staff.id}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={staff.avatar} alt={`${staff.firstName} ${staff.lastName}`} />
                                                            <AvatarFallback>{staff.firstName.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <span>{staff.firstName} {staff.lastName}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{staff.department}</TableCell>
                                                <TableCell>{staff.role}</TableCell>
                                                <TableCell><Badge variant="secondary">Active</Badge></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

