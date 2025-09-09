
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
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Download } from 'lucide-react';
import Papa from 'papaparse';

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

const staffFields: { key: keyof StaffMember; label: string }[] = [
    { key: 'loginId', label: 'Login ID' },
    { key: 'firstName', label: 'First Name' },
    { key: 'middleName', label: 'Middle Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'email', label: 'Email' },
    { key: 'dateOfBirth', label: 'Date of Birth' },
    { key: 'gender', label: 'Gender' },
    { key: 'maritalStatus', label: 'Marital Status' },
    { key: 'role', label: 'Role' },
    { key: 'educationalQualification', label: 'Qualification' },
    { key: 'contactNumber', label: 'Contact Number' },
    { key: 'alternateContactNumber', label: 'Alternate Contact' },
    { key: 'department', label: 'Department' },
    { key: 'experienceInYears', label: 'Experience (Years)' },
    { key: 'emergencyContactName', label: 'Emergency Contact Name' },
    { key: 'emergencyContactNumber', label: 'Emergency Contact Number' },
];


export default function StaffDirectoryPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [selectedFields, setSelectedFields] = useState<Set<keyof StaffMember>>(
        new Set(['firstName', 'lastName', 'role', 'department', 'email', 'contactNumber'])
    );

    useEffect(() => {
        getStaffDirectory().then(data => {
            setStaff(data);
            setLoading(false);
        });
    }, []);

    const filteredStaff = staff.filter(staffMember => {
        const fullName = [staffMember.firstName, staffMember.middleName, staffMember.lastName].filter(Boolean).join(' ').toLowerCase();
        return fullName.includes(searchTerm.toLowerCase()) ||
               staffMember.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
               staffMember.role.toLowerCase().includes(searchTerm.toLowerCase())
    });
    
    const handleFieldToggle = (fieldKey: keyof StaffMember) => {
        setSelectedFields(prev => {
            const newSet = new Set(prev);
            if (newSet.has(fieldKey)) {
                newSet.delete(fieldKey);
            } else {
                newSet.add(fieldKey);
            }
            return newSet;
        });
    };

    const handleDownloadCsv = () => {
        const headers = Array.from(selectedFields).map(key => staffFields.find(f => f.key === key)?.label || key);
        const data = filteredStaff.map(staffMember => {
            const row: Record<string, any> = {};
            selectedFields.forEach(key => {
                row[staffFields.find(f => f.key === key)?.label || key] = staffMember[key];
            });
            return row;
        });

        const csv = Papa.unparse({
            fields: headers,
            data: data.map(Object.values)
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `staff_directory_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsExportModalOpen(false);
    };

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
                     <div className="pt-4 flex gap-2">
                        <Input
                            placeholder="Search by name, role, or department..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                         <Button variant="outline" onClick={() => setIsExportModalOpen(true)}>
                            <Download className="mr-2 h-4 w-4"/>
                            Export
                        </Button>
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
                                    {filteredStaff.map((staffMember) => {
                                        const fullName = [staffMember.firstName, staffMember.middleName, staffMember.lastName].filter(Boolean).join(' ');
                                        return (
                                            <TableRow key={staffMember.id}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={staffMember.avatar} alt={fullName} />
                                                            <AvatarFallback>{staffMember.firstName.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <span>{fullName}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{staffMember.role}</Badge>
                                                </TableCell>
                                                <TableCell>{staffMember.department}</TableCell>
                                                <TableCell>{staffMember.contactNumber}</TableCell>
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

            <Dialog open={isExportModalOpen} onOpenChange={setIsExportModalOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Export Staff Data</DialogTitle>
                        <DialogDescription>
                            Select the fields you want to include in the CSV export.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 grid grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-4">
                        {staffFields.map(field => (
                            <div key={field.key} className="flex items-center space-x-2">
                                <Checkbox
                                    id={`field-${field.key}`}
                                    checked={selectedFields.has(field.key)}
                                    onCheckedChange={() => handleFieldToggle(field.key)}
                                />
                                <Label htmlFor={`field-${field.key}`} className="font-normal cursor-pointer">
                                    {field.label}
                                </Label>
                            </div>
                        ))}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsExportModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleDownloadCsv} disabled={selectedFields.size === 0}>
                            <Download className="mr-2 h-4 w-4"/>
                            Download CSV
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
