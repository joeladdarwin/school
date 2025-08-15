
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
import { CheckCircle2 } from "lucide-react";

export default function ManageApplicantsPage() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const fetchApplicants = () => {
        startTransition(async () => {
            const data = await getApplicants();
            setApplicants(data.filter(a => a.status === 'ApprovedByPrincipal'));
        });
    };

    useEffect(() => {
        fetchApplicants();
    }, []);

    const handleFeePaid = (applicantId: string) => {
        startTransition(async () => {
            const result = await updateApplicantStatusAction(applicantId, 'FeePaid');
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
                    <CardTitle>Manage Fee Payments</CardTitle>
                    <CardDescription>
                        A list of all applicants approved by the Principal. Mark fees as paid to proceed with admission.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Applicant Name</TableHead>
                                    <TableHead>Applying For</TableHead>
                                    <TableHead>Approved On</TableHead>
                                    <TableHead>Contact</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isPending ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">Loading applicants...</TableCell>
                                    </TableRow>
                                ) : applicants.map((applicant) => (
                                    <TableRow key={applicant.id}>
                                        <TableCell className="font-medium">{applicant.name}</TableCell>
                                        <TableCell>{applicant.applyingForClass}</TableCell>
                                        <TableCell>{applicant.statusUpdateDate ? format(new Date(applicant.statusUpdateDate), 'PPP') : 'N/A'}</TableCell>
                                        <TableCell>{applicant.contactNumber}</TableCell>
                                        <TableCell className="text-right">
                                            <Button size="sm" onClick={() => handleFeePaid(applicant.id)}>
                                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                                Mark as Fee Paid
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && applicants.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">No applicants awaiting fee payment.</TableCell>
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
