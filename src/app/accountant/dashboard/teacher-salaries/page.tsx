
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { mockStaffDirectory } from "@/lib/mock-data";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

type SalaryStatus = 'Paid' | 'Pending' | 'Processing';
const currentMonth = format(new Date(), 'MMMM yyyy');

export default function TeacherSalariesPage() {
    const { toast } = useToast();

    const handleProcessSalary = (teacherName: string) => {
        toast({
            title: "Salary Processed",
            description: `Salary for ${teacherName} for ${currentMonth} has been processed.`,
        });
        // In a real app, update state and call a server action.
    };
    
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

    // Mock salary and status
    const staffWithSalary = mockStaffDirectory.map(staff => ({
        ...staff,
        salary: 50000 + (staff.experienceInYears * 1000), // Mock salary calculation
        status: ['Paid', 'Pending', 'Processing'][staff.id.length % 3] as SalaryStatus
    }));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Teacher Salaries</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage and process monthly salaries for all staff members.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Salary Status for {currentMonth}</CardTitle>
                    <CardDescription>View staff salaries and process payments.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Teacher Name</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Salary Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {staffWithSalary.map((staff) => (
                                    <TableRow key={staff.id}>
                                        <TableCell className="font-medium">{staff.firstName} {staff.lastName}</TableCell>
                                        <TableCell>{staff.department}</TableCell>
                                        <TableCell>{staff.role}</TableCell>
                                        <TableCell>{formatCurrency(staff.salary)}</TableCell>
                                        <TableCell>
                                            <Badge className={cn({
                                                'bg-green-500 text-white': staff.status === 'Paid',
                                                'bg-yellow-500 text-white': staff.status === 'Pending',
                                                'bg-blue-500 text-white': staff.status === 'Processing',
                                            })}>{staff.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {staff.status === 'Pending' && (
                                                <Button size="sm" onClick={() => handleProcessSalary(`${staff.firstName} ${staff.lastName}`)}>Process Salary</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
