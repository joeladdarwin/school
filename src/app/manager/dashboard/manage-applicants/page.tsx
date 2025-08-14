
"use client";

import { useState, useEffect, useTransition } from 'react';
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
import { getApplicants, updateApplicantStatusAction } from '@/lib/actions';
import type { Applicant } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, User, FileText, XCircle, CheckCircle2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

function ApplicantDetails({ applicant }: { applicant: Applicant }) {
    return (
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
                <DialogTitle>Applicant Details</DialogTitle>
                <DialogDescription>
                    Full application details for {applicant.name}.
                </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
                <Card>
                    <CardHeader><CardTitle>Academic Information</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-1">
                         <p><strong>Applying for Class:</strong> {applicant.applyingForClass}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-1">
                        <p><strong>Date of Birth:</strong> {applicant.dateOfBirth}</p>
                        <p><strong>Blood Group:</strong> {applicant.bloodGroup}</p>
                        <p><strong>Caste / Community:</strong> {applicant.caste} / {applicant.community}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Parent/Guardian Information</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-1">
                        <p><strong>Father's Name:</strong> {applicant.fatherGuardianName}</p>
                        <p><strong>Father's Occupation:</strong> {applicant.fatherOccupation}</p>
                        <p><strong>Mother's Name:</strong> {applicant.motherName}</p>
                        <p><strong>Mother's Occupation:</strong> {applicant.motherOccupation}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Contact Information</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-1">
                        <p><strong>Address:</strong> {applicant.address}</p>
                        <p><strong>Emergency Contact Name:</strong> {applicant.contactName}</p>
                        <p><strong>Emergency Contact Number:</strong> {applicant.contactNumber}</p>
                        <p><strong>Alternate Number:</strong> {applicant.alternateContactNumber}</p>
                    </CardContent>
                </Card>
                {applicant.hasSibling === 'yes' && (
                    <Card>
                        <CardHeader><CardTitle>Sibling Information</CardTitle></CardHeader>
                        <CardContent className="text-sm space-y-1">
                            <p><strong>Sibling's Name:</strong> {applicant.siblingName}</p>
                            <p><strong>Sibling's Class:</strong> {applicant.siblingClass}</p>
                            <p><strong>Sibling's Section:</strong> {applicant.siblingSection}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </DialogContent>
    )
}

export default function ManageApplicantsPage() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const fetchApplicants = () => {
        startTransition(async () => {
            const data = await getApplicants();
            setApplicants(data);
        });
    };

    useEffect(() => {
        fetchApplicants();
    }, []);

    const handleStatusChange = (applicantId: string, status: 'Accepted' | 'Rejected' | 'In Progress') => {
        startTransition(async () => {
            const result = await updateApplicantStatusAction(applicantId, status);
            if (result.success) {
                toast({ title: 'Success', description: result.message });
                fetchApplicants();
            } else {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            }
        });
    };

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Manage Applicants</CardTitle>
                    <CardDescription>
                        There are currently {applicants.length} applications to review.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Applicant Name</TableHead>
                                    <TableHead>Applying For</TableHead>
                                    <TableHead>Applied On</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isPending ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="h-24 text-center">Loading applicants...</TableCell>
                                    </TableRow>
                                ) : applicants.map((applicant) => (
                                    <TableRow key={applicant.id}>
                                        <TableCell className="font-medium">{applicant.name}</TableCell>
                                        <TableCell>{applicant.applyingForClass}</TableCell>
                                        <TableCell>{format(new Date(applicant.applicationDate), 'PPP')}</TableCell>
                                        <TableCell>{applicant.contactNumber}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={cn({
                                                    'bg-blue-500 text-white': applicant.status === 'Received',
                                                    'bg-yellow-500 text-white': applicant.status === 'In Progress',
                                                    'bg-green-500 text-white': applicant.status === 'Accepted',
                                                    'bg-red-500 text-white': applicant.status === 'Rejected',
                                                })}
                                            >
                                                {applicant.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Dialog>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                            <span className="sr-only">Open menu</span>
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                        <DialogTrigger asChild>
                                                             <DropdownMenuItem><FileText className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                                                        </DialogTrigger>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, 'Accepted')}>
                                                            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> Mark as Accepted
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, 'Rejected')}>
                                                            <XCircle className="mr-2 h-4 w-4 text-red-500" /> Mark as Rejected
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, 'In Progress')}>
                                                            <User className="mr-2 h-4 w-4 text-yellow-500" /> Mark In Progress
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                                <ApplicantDetails applicant={applicant} />
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && applicants.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} className="h-24 text-center">No applicants found.</TableCell>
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
