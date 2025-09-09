
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { getStaffDirectory } from "@/lib/actions";
import type { StaffMember } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';


function StaffSkeleton() {
    return (
        <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    )
}

export default function StaffDirectoryPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        getStaffDirectory().then(data => {
            setStaff(data);
            setLoading(false);
        });
    }, []);

    const filteredStaff = staff.filter(staff => {
        const fullName = [staff.firstName, staff.middleName, staff.lastName].filter(Boolean).join(' ').toLowerCase();
        return fullName.includes(searchTerm.toLowerCase()) ||
               staff.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
               staff.role.toLowerCase().includes(searchTerm.toLowerCase())
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Staff Directory</h1>
                <p className="mt-1 text-muted-foreground">
                    A comprehensive directory of all school staff members.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Staff</CardTitle>
                    <CardDescription>
                       You can search for staff by name, role, or department.
                    </CardDescription>
                     <div className="pt-4">
                        <Input
                            placeholder="Search by name, role, or department..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        {loading ? <StaffSkeleton /> : (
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
                                    {filteredStaff.map((staff) => {
                                        const fullName = [staff.firstName, staff.middleName, staff.lastName].filter(Boolean).join(' ');
                                        return (
                                            <TableRow key={staff.id}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={staff.avatar} alt={fullName} />
                                                            <AvatarFallback>{staff.firstName.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <span>{fullName}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{staff.role}</Badge>
                                                </TableCell>
                                                <TableCell>{staff.department}</TableCell>
                                                <TableCell>{staff.contactNumber}</TableCell>
                                            </TableRow>
                                        )
                                    })}
                                    {filteredStaff.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center h-24">No staff members found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

    
