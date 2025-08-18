
"use client";

import { useState, useEffect, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { getAcademicsContent } from '@/lib/actions';
import type { Course } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function DepartmentSkeleton() {
    return (
        <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    )
}

export default function ManageDepartmentPage() {
    const [departments, setDepartments] = useState<Course[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(() => {
            getAcademicsContent().then(setDepartments);
        });
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Departments</h1>
                <p className="mt-1 text-muted-foreground">
                    View the list of academic departments in the school.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Department List</CardTitle>
                    <CardDescription>A list of all academic departments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Department Name</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead className="text-right">Faculty Count</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isPending ? (
                                    <TableRow>
                                        <TableCell colSpan={3}>
                                            <DepartmentSkeleton />
                                        </TableCell>
                                    </TableRow>
                                ) : departments.length > 0 ? (
                                    departments.map((dept) => (
                                        <TableRow key={dept.id}>
                                            <TableCell className="font-medium">{dept.title}</TableCell>
                                            <TableCell className="text-muted-foreground">{dept.description}</TableCell>
                                            <TableCell className="text-right font-semibold">
                                                {dept.faculty?.length || 0}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="h-24 text-center">
                                            No departments found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
