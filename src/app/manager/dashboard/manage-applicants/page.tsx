
"use client";

import { useState, useEffect, useTransition, useActionState } from 'react';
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
import { getApplicants, getClasses, moveApplicantToStudentAction } from '@/lib/actions';
import type { Applicant, TeacherClass } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, FileText } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { useFormStatus } from 'react-dom';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
                         <p><strong>Father's Annual Salary:</strong> {applicant.fatherSalary}</p>
                        <p><strong>Father's Qualification:</strong> {applicant.fatherEducationalQualification}</p>
                        <p><strong>Mother's Name:</strong> {applicant.motherName}</p>
                        <p><strong>Mother's Occupation:</strong> {applicant.motherOccupation}</p>
                         <p><strong>Mother's Annual Salary:</strong> {applicant.motherSalary}</p>
                        <p><strong>Mother's Qualification:</strong> {applicant.motherEducationalQualification}</p>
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

function EnrollStudentDialog({ applicant, classes }: { applicant: Applicant; classes: TeacherClass[] }) {
    const [moveState, formAction] = useActionState(moveApplicantToStudentAction, { message: null, errors: null });
    const { toast } = useToast();

    useEffect(() => {
        if(moveState.message) {
            if(moveState.errors) {
                 toast({ title: 'Error', description: moveState.message, variant: 'destructive' });
            } else {
                 toast({ title: 'Success', description: moveState.message });
            }
        }
    }, [moveState, toast]);

    const SubmitButton = () => {
        const { pending } = useFormStatus();
        return <Button type="submit" disabled={pending}>{pending ? "Moving..." : "Move to Classroom"}</Button>;
    }

    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Enroll {applicant.name}</DialogTitle>
                <DialogDescription>Select a class and section to enroll this student.</DialogDescription>
            </DialogHeader>
            <form action={formAction}>
                <input type="hidden" name="applicantId" value={applicant.id} />
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="classId">Classroom</Label>
                        <Select name="classId">
                            <SelectTrigger><SelectValue placeholder="Select a class and section" /></SelectTrigger>
                            <SelectContent>
                                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}, {c.section} Section</SelectItem>)}
                            </SelectContent>
                        </Select>
                         {moveState?.errors?.classId && <p className="text-sm text-destructive mt-1">{moveState.errors.classId.join(', ')}</p>}
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                    <SubmitButton />
                </DialogFooter>
            </form>
        </DialogContent>
    );
}

export default function ManageApplicantsPage() {
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [classes, setClasses] = useState<TeacherClass[]>([]);
    const [isPending, startTransition] = useTransition();

    const fetchData = () => {
        startTransition(async () => {
            const [applicantData, classData] = await Promise.all([getApplicants(), getClasses()]);
            setApplicants(applicantData.filter(a => a.status === 'FeePaid'));
            setClasses(classData);
        });
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Manage Final Admissions</CardTitle>
                    <CardDescription>
                        Showing {applicants.length} applicants who are approved and have paid fees. Enroll them into a class.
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
                                    <TableHead>Status</TableHead>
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
                                        <TableCell>{format(new Date(applicant.applicationDate), 'PPP')}</TableCell>
                                        <TableCell>
                                            <Badge className="bg-green-500 text-white">
                                                Ready to Enroll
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
                                                        <DialogTrigger asChild>
                                                             <DropdownMenuItem><FileText className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                                                        </DialogTrigger>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                                <ApplicantDetails applicant={applicant} />
                                            </Dialog>
                                            <Dialog>
                                                 <DialogTrigger asChild>
                                                     <Button size="sm">Make as Student</Button>
                                                 </DialogTrigger>
                                                <EnrollStudentDialog applicant={applicant} classes={classes} />
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {!isPending && applicants.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">No applicants are ready for enrollment.</TableCell>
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
