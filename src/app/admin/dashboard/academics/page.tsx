
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Edit } from "lucide-react";
import { courses } from "@/lib/mock-data";
import type { Course } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


export default function AdminAcademicsPage() {
    const [departments, setDepartments] = useState<Course[]>(courses);
    const [newDeptName, setNewDeptName] = useState('');
    const [newDeptDesc, setNewDeptDesc] = useState('');

    const handleAddDepartment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newDeptName || !newDeptDesc) return;

        const newDepartment: Course = {
            id: `dept-${newDeptName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
            title: newDeptName,
            description: newDeptDesc,
            faculty: [],
        };

        setDepartments(prev => [...prev, newDepartment]);
        setNewDeptName('');
        setNewDeptDesc('');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Academics</h1>
                <p className="mt-1 text-muted-foreground">
                    Add, edit, or remove departments and faculty members.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Add New Department</CardTitle>
                    <CardDescription>Create a new department to be displayed on the academics page.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleAddDepartment} className="flex items-end gap-4">
                        <div className="flex-grow space-y-2">
                            <Label htmlFor="dept-name">Department Name</Label>
                            <Input 
                                id="dept-name" 
                                placeholder="e.g., Department of History"
                                value={newDeptName}
                                onChange={(e) => setNewDeptName(e.target.value)}
                             />
                        </div>
                         <div className="flex-grow space-y-2">
                            <Label htmlFor="dept-desc">Department Description</Label>
                            <Input 
                                id="dept-desc" 
                                placeholder="A brief description of the department."
                                value={newDeptDesc}
                                onChange={(e) => setNewDeptDesc(e.target.value)}
                             />
                        </div>
                        <Button type="submit">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Department
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <h2 className="text-xl font-bold font-headline">Existing Departments</h2>

            <Accordion type="single" collapsible className="w-full space-y-4">
                {departments.map((course) => (
                    <AccordionItem key={course.id} value={course.id} className="border rounded-lg">
                        <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                           {course.title}
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-0">
                           <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="font-medium">Description:</p>
                                    <p className="text-muted-foreground">{course.description}</p>
                                </div>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Faculty Members</CardTitle>
                                         <CardDescription>Manage staff for this department.</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Name</TableHead>
                                                    <TableHead>Title (Standard & Section)</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {course.faculty.map((staff) => (
                                                    <TableRow key={staff.name}>
                                                        <TableCell className="font-medium">{staff.name}</TableCell>
                                                        <TableCell>{staff.title}</TableCell>
                                                        <TableCell className="text-right space-x-2">
                                                            <Button variant="ghost" size="icon">
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                                {course.faculty.length === 0 && (
                                                    <TableRow>
                                                        <TableCell colSpan={3} className="text-center text-muted-foreground">No staff members found.</TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                    <CardFooter>
                                        <Button variant="outline">
                                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Staff
                                        </Button>
                                    </CardFooter>
                                </Card>
                                 <div className="flex justify-end pt-4 border-t">
                                     <Button variant="destructive">Delete Department</Button>
                                 </div>
                           </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            
        </div>
    );
}
