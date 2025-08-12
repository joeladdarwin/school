
"use client";

import { useState, useMemo, useEffect } from 'react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTeacherClasses, getStaffDirectory } from '@/lib/actions';
import type { Student, StaffMember, TeacherClass } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function ManageMembersPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [teacherClasses, setTeacherClasses] = useState<TeacherClass[]>([]);
    const [staffDirectory, setStaffDirectory] = useState<StaffMember[]>([]);
    
    useEffect(() => {
        getTeacherClasses().then(setTeacherClasses);
        getStaffDirectory().then(setStaffDirectory);
    }, []);

    const allStudents = useMemo(() => {
        return teacherClasses.flatMap(c => 
            c.students.map(s => ({
                ...s,
                className: c.name
            }))
        ).sort((a,b) => a.name.localeCompare(b.name));
    }, [teacherClasses]);

    const filteredStudents = useMemo(() => {
        return allStudents.filter(s => 
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.className.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [allStudents, searchTerm]);
    
    const filteredStaff = useMemo(() => {
        return staffDirectory.filter(s => 
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.role.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [staffDirectory, searchTerm]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Library Members</h1>
                <p className="mt-1 text-muted-foreground">
                    View and search all students and staff members eligible to borrow books.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Member Directory</CardTitle>
                            <CardDescription>A comprehensive list of all students and staff.</CardDescription>
                        </div>
                        <Input
                            placeholder="Search by name, class, or department..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-80"
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="students">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="students">Students</TabsTrigger>
                            <TabsTrigger value="staff">Staff</TabsTrigger>
                        </TabsList>
                        <TabsContent value="students" className="mt-4">
                            <div className="overflow-x-auto max-h-[600px]">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Roll No.</TableHead>
                                            <TableHead>Student Name</TableHead>
                                            <TableHead>Class</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell>{student.rollNumber}</TableCell>
                                                <TableCell className="font-medium">{student.name}</TableCell>
                                                <TableCell>{student.className}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </TabsContent>
                        <TabsContent value="staff" className="mt-4">
                            <div className="overflow-x-auto max-h-[600px]">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Department</TableHead>
                                            <TableHead>Role</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredStaff.map((staff) => (
                                            <TableRow key={staff.id}>
                                                <TableCell className="font-medium flex items-center gap-2">
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarImage src={staff.avatar} alt={`${staff.firstName} ${staff.lastName}`} />
                                                        <AvatarFallback>{staff.firstName[0]}{staff.lastName[0]}</AvatarFallback>
                                                    </Avatar>
                                                    {staff.firstName} {staff.lastName}
                                                </TableCell>
                                                <TableCell>{staff.department}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{staff.role}</Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}

    