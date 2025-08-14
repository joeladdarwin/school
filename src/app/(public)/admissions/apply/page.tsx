
'use client';

import { useState, useActionState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from '@/components/ui/textarea';
import { addApplicantAction, getClasses } from "@/lib/actions";
import { useToast } from '@/hooks/use-toast';
import { useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import Link from 'next/link';
import type { TeacherClass } from '@/lib/types';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const communityCategories = ["OC", "BC", "MBC", "SC", "ST"];

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} size="lg" className="w-full">
            {pending ? 'Submitting Application...' : 'Submit Application'}
        </Button>
    )
}

export default function OnlineApplicationPage() {
    const { toast } = useToast();
    const [state, formAction] = useActionState(addApplicantAction, { message: null, errors: {} });
    const [hasSibling, setHasSibling] = useState('no');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [allClasses, setAllClasses] = useState<string[]>([]);

    useEffect(() => {
        getClasses().then(classes => {
            const uniqueStandards = [...new Set(classes.map(c => c.name.split(',')[0].trim()))];
            setAllClasses(uniqueStandards);
        });
    }, []);

    useEffect(() => {
        if (state.message) {
            if (state.errors && Object.keys(state.errors).length > 0) {
                toast({ title: 'Error', description: state.message, variant: 'destructive' });
            } else {
                setIsSubmitted(true);
            }
        }
    }, [state, toast]);

    if (isSubmitted) {
        return (
            <div className="container py-12 md:py-24 flex items-center justify-center">
                <Card className="w-full max-w-2xl text-center">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline">Application Submitted!</CardTitle>
                        <CardDescription>
                            Thank you for applying. Your application has been received successfully. We will review it and get back to you soon.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Application Reference: <span className="font-semibold text-foreground">{state.referenceId}</span></p>
                    </CardContent>
                    <CardFooter className="justify-center">
                        <Button asChild>
                            <Link href="/">Return to Homepage</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        )
    }

    return (
        <div className="container py-12 md:py-24">
            <Card className="max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold font-headline">Online Application Form</CardTitle>
                    <CardDescription>Please fill out the details below to apply for admission.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-8">
                        <div className="border-b pb-6">
                             <h3 className="text-lg font-medium mb-4">Academic Details</h3>
                             <div className="space-y-2">
                                <Label htmlFor="applyingForClass">Applying for Class</Label>
                                <Select name="applyingForClass">
                                    <SelectTrigger id="applyingForClass">
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allClasses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                {state?.errors?.applyingForClass && <p className="text-sm text-destructive">{state.errors.applyingForClass.join(', ')}</p>}
                             </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Student Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" name="firstName" />
                                    {state?.errors?.firstName && <p className="text-sm text-destructive">{state.errors.firstName.join(', ')}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="middleName">Middle Name</Label>
                                    <Input id="middleName" name="middleName" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" name="lastName" />
                                    {state?.errors?.lastName && <p className="text-sm text-destructive">{state.errors.lastName.join(', ')}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                    <Input id="dateOfBirth" name="dateOfBirth" type="date" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="bloodGroup">Blood Group</Label>
                                    <Select name="bloodGroup">
                                        <SelectTrigger id="bloodGroup"><SelectValue placeholder="Select Blood Group" /></SelectTrigger>
                                        <SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="caste">Caste</Label>
                                    <Input id="caste" name="caste" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="community">Community</Label>
                                    <Select name="community">
                                        <SelectTrigger id="community"><SelectValue placeholder="Select Community" /></SelectTrigger>
                                        <SelectContent>{communityCategories.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Parent/Guardian Details</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherGuardianName">Father's Name</Label>
                                    <Input id="fatherGuardianName" name="fatherGuardianName" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherName">Mother's Name</Label>
                                    <Input id="motherName" name="motherName" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                                    <Input id="fatherOccupation" name="fatherOccupation" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                                    <Input id="motherOccupation" name="motherOccupation" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherSalary">Father's Annual Salary</Label>
                                    <Input id="fatherSalary" name="fatherSalary" type="number" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherSalary">Mother's Annual Salary</Label>
                                    <Input id="motherSalary" name="motherSalary" type="number" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherEducationalQualification">Father's Qualification</Label>
                                    <Input id="fatherEducationalQualification" name="fatherEducationalQualification" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherEducationalQualification">Mother's Qualification</Label>
                                    <Input id="motherEducationalQualification" name="motherEducationalQualification" />
                                </div>
                            </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Contact & Address</h3>
                            <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <Textarea id="address" name="address" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="contactName">Emergency Contact Name</Label>
                                    <Input id="contactName" name="contactName" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Emergency Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" />
                                </div>
                            </div>
                            <div className="space-y-2 mt-4">
                                <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                <Input id="alternateContactNumber" name="alternateContactNumber" type="tel" />
                            </div>
                        </div>
                        
                        <div className="space-y-2 pt-4">
                            <Label>Any Siblings in Our School?</Label>
                            <RadioGroup name="hasSibling" value={hasSibling} onValueChange={setHasSibling} className="flex gap-4">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="hasSibling-yes" /><Label htmlFor="hasSibling-yes">Yes</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="hasSibling-no" /><Label htmlFor="hasSibling-no">No</Label></div>
                            </RadioGroup>
                        </div>
                        {hasSibling === 'yes' && (
                            <div className="p-4 bg-muted/50 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2 md:col-span-3">
                                    <Label htmlFor="siblingName">Sibling's Name</Label>
                                    <Input id="siblingName" name="siblingName" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingClass">Class</Label>
                                    <Input id="siblingClass" name="siblingClass" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingSection">Section</Label>
                                    <Input id="siblingSection" name="siblingSection" />
                                </div>
                            </div>
                        )}
                        <CardFooter className="p-0 pt-6">
                            <SubmitButton />
                        </CardFooter>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
