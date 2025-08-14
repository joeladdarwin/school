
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
import Link from 'next/link';
import type { TeacherClass } from '@/lib/types';
import { ArrowRight, Edit, IndianRupee } from 'lucide-react';
import { z } from 'zod';
import { format } from 'date-fns';
import Image from 'next/image';

const applicantSchema = z.object({
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
  applyingForClass: z.string().min(1, 'Applying for Class is required'),
  // Add all other fields with validations if needed
});


const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const communityCategories = ["OC", "BC", "MBC", "SC", "ST"];

export default function OnlineApplicationPage() {
    const { toast } = useToast();
    const [state, formAction] = useActionState(addApplicantAction, { message: null, errors: {} });
    
    const [step, setStep] = useState('form');
    const [applicantData, setApplicantData] = useState<FormData | null>(null);
    const [hasSibling, setHasSibling] = useState('no');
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
                setStep('submitted');
            }
        }
    }, [state, toast]);
    
    const handleSaveAndPreview = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        
        const validatedFields = applicantSchema.safeParse(Object.fromEntries(formData.entries()));
        if (!validatedFields.success) {
            toast({
              title: "Validation Failed",
              description: "Please fill out all required fields before proceeding.",
              variant: "destructive",
            });
            return;
        }

        setApplicantData(formData);
        setStep('preview');
    };

    const handleConfirmAndPay = () => {
        setStep('payment');
    };
    
    const handleMakePayment = () => {
        if (applicantData) {
            formAction(applicantData);
        }
    }
    
    if (step === 'submitted') {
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

    if (step === 'payment') {
        return (
            <div className="container py-12 md:py-24 flex items-center justify-center">
                <Card className="w-full max-w-md text-center">
                     <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline">Final Step: Application Fee</CardTitle>
                        <CardDescription>
                            Scan the QR code with any UPI app to pay the application fee.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="p-4 border rounded-lg bg-muted/50 flex flex-col items-center gap-4">
                            <div className="relative w-48 h-48">
                                <Image 
                                    src="https://placehold.co/300x300.png"
                                    alt="UPI QR Code"
                                    data-ai-hint="QR code"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="text-center">
                                <p className="text-lg font-medium">Application Fee:</p>
                                <p className="text-3xl font-bold flex items-center justify-center"><IndianRupee className="h-6 w-6 mr-1" /> 500</p>
                            </div>
                        </div>
                         <Button onClick={handleMakePayment} size="lg" className="w-full">
                            Confirm Payment & Submit Application
                        </Button>
                         <p className="text-xs text-muted-foreground">
                            After payment, click the button above to finalize your application.
                        </p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (step === 'preview' && applicantData) {
        const DetailRow = ({ label, value }: { label: string, value: string | undefined | null }) => (
            <div className="flex flex-col sm:flex-row justify-between py-2 border-b">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium text-right">{value || 'N/A'}</dd>
            </div>
        );

        return (
             <div className="container py-12 md:py-24">
                <Card className="max-w-4xl mx-auto">
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline">Preview Your Application</CardTitle>
                        <CardDescription>Please review all the information below carefully before confirming.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 text-sm">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">Academic Details</h3>
                            <dl><DetailRow label="Applying for Class" value={applicantData.get('applyingForClass')?.toString()} /></dl>
                        </div>
                        <div className="space-y-2">
                             <h3 className="font-semibold text-lg">Student Details</h3>
                             <dl>
                                <DetailRow label="Full Name" value={[applicantData.get('firstName'), applicantData.get('middleName'), applicantData.get('lastName')].filter(Boolean).join(' ')} />
                                <DetailRow label="Date of Birth" value={applicantData.get('dateOfBirth') ? format(new Date(applicantData.get('dateOfBirth') as string), 'PPP') : 'N/A'} />
                                <DetailRow label="Blood Group" value={applicantData.get('bloodGroup')?.toString()} />
                                <DetailRow label="Caste" value={applicantData.get('caste')?.toString()} />
                                <DetailRow label="Community" value={applicantData.get('community')?.toString()} />
                             </dl>
                        </div>
                         <div className="space-y-2">
                             <h3 className="font-semibold text-lg">Parent/Guardian Details</h3>
                             <dl>
                                <DetailRow label="Father's Name" value={applicantData.get('fatherGuardianName')?.toString()} />
                                <DetailRow label="Mother's Name" value={applicantData.get('motherName')?.toString()} />
                                <DetailRow label="Father's Occupation" value={applicantData.get('fatherOccupation')?.toString()} />
                                <DetailRow label="Mother's Occupation" value={applicantData.get('motherOccupation')?.toString()} />
                                <DetailRow label="Father's Annual Salary" value={applicantData.get('fatherSalary') ? `₹ ${applicantData.get('fatherSalary')}` : ''} />
                                <DetailRow label="Mother's Annual Salary" value={applicantData.get('motherSalary') ? `₹ ${applicantData.get('motherSalary')}` : ''} />
                                <DetailRow label="Father's Qualification" value={applicantData.get('fatherEducationalQualification')?.toString()} />
                                <DetailRow label="Mother's Qualification" value={applicantData.get('motherEducationalQualification')?.toString()} />
                             </dl>
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">Contact & Address</h3>
                            <dl>
                                <DetailRow label="Address" value={applicantData.get('address')?.toString()} />
                                <DetailRow label="Emergency Contact Name" value={applicantData.get('contactName')?.toString()} />
                                <DetailRow label="Emergency Contact Number" value={applicantData.get('contactNumber')?.toString()} />
                                <DetailRow label="Alternate Contact Number" value={applicantData.get('alternateContactNumber')?.toString()} />
                            </dl>
                        </div>
                        {applicantData.get('hasSibling') === 'yes' && (
                             <div className="space-y-2">
                                <h3 className="font-semibold text-lg">Sibling Information</h3>
                                <dl>
                                    <DetailRow label="Sibling's Name" value={applicantData.get('siblingName')?.toString()} />
                                    <DetailRow label="Sibling's Class" value={applicantData.get('siblingClass')?.toString()} />
                                    <DetailRow label="Sibling's Section" value={applicantData.get('siblingSection')?.toString()} />
                                </dl>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex justify-end gap-4">
                        <Button variant="outline" onClick={() => setStep('form')}><Edit className="mr-2 h-4 w-4" /> Edit Application</Button>
                        <Button onClick={handleConfirmAndPay}><ArrowRight className="mr-2 h-4 w-4" /> Confirm & Proceed to Pay</Button>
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
                    <form onSubmit={handleSaveAndPreview} className="space-y-8">
                        <div className="border-b pb-6">
                             <h3 className="text-lg font-medium mb-4">Academic Details</h3>
                             <div className="space-y-2">
                                <Label htmlFor="applyingForClass">Applying for Class</Label>
                                <Select name="applyingForClass" defaultValue={applicantData?.get('applyingForClass')?.toString()}>
                                    <SelectTrigger id="applyingForClass">
                                        <SelectValue placeholder="Select a class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {allClasses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                             </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Student Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" name="firstName" defaultValue={applicantData?.get('firstName')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="middleName">Middle Name</Label>
                                    <Input id="middleName" name="middleName" defaultValue={applicantData?.get('middleName')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" name="lastName" defaultValue={applicantData?.get('lastName')?.toString()} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                                    <Input id="dateOfBirth" name="dateOfBirth" type="date" defaultValue={applicantData?.get('dateOfBirth')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="bloodGroup">Blood Group</Label>
                                    <Select name="bloodGroup" defaultValue={applicantData?.get('bloodGroup')?.toString()}>
                                        <SelectTrigger id="bloodGroup"><SelectValue placeholder="Select Blood Group" /></SelectTrigger>
                                        <SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="caste">Caste</Label>
                                    <Input id="caste" name="caste" defaultValue={applicantData?.get('caste')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="community">Community</Label>
                                    <Select name="community" defaultValue={applicantData?.get('community')?.toString()}>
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
                                    <Input id="fatherGuardianName" name="fatherGuardianName" defaultValue={applicantData?.get('fatherGuardianName')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherName">Mother's Name</Label>
                                    <Input id="motherName" name="motherName" defaultValue={applicantData?.get('motherName')?.toString()} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                                    <Input id="fatherOccupation" name="fatherOccupation" defaultValue={applicantData?.get('fatherOccupation')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                                    <Input id="motherOccupation" name="motherOccupation" defaultValue={applicantData?.get('motherOccupation')?.toString()} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherSalary">Father's Annual Salary</Label>
                                    <Input id="fatherSalary" name="fatherSalary" type="number" defaultValue={applicantData?.get('fatherSalary')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherSalary">Mother's Annual Salary</Label>
                                    <Input id="motherSalary" name="motherSalary" type="number" defaultValue={applicantData?.get('motherSalary')?.toString()} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fatherEducationalQualification">Father's Qualification</Label>
                                    <Input id="fatherEducationalQualification" name="fatherEducationalQualification" defaultValue={applicantData?.get('fatherEducationalQualification')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="motherEducationalQualification">Mother's Qualification</Label>
                                    <Input id="motherEducationalQualification" name="motherEducationalQualification" defaultValue={applicantData?.get('motherEducationalQualification')?.toString()} />
                                </div>
                            </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Contact & Address</h3>
                            <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <Textarea id="address" name="address" defaultValue={applicantData?.get('address')?.toString()} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="contactName">Emergency Contact Name</Label>
                                    <Input id="contactName" name="contactName" defaultValue={applicantData?.get('contactName')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactNumber">Emergency Contact Number</Label>
                                    <Input id="contactNumber" name="contactNumber" type="tel" defaultValue={applicantData?.get('contactNumber')?.toString()} />
                                </div>
                            </div>
                            <div className="space-y-2 mt-4">
                                <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                                <Input id="alternateContactNumber" name="alternateContactNumber" type="tel" defaultValue={applicantData?.get('alternateContactNumber')?.toString()} />
                            </div>
                        </div>
                        
                        <div className="space-y-2 pt-4">
                            <Label>Any Siblings in Our School?</Label>
                            <RadioGroup name="hasSibling" value={applicantData?.get('hasSibling')?.toString() || hasSibling} onValueChange={setHasSibling} className="flex gap-4">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="hasSibling-yes" /><Label htmlFor="hasSibling-yes">Yes</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="hasSibling-no" /><Label htmlFor="hasSibling-no">No</Label></div>
                            </RadioGroup>
                        </div>
                        {(applicantData?.get('hasSibling')?.toString() || hasSibling) === 'yes' && (
                            <div className="p-4 bg-muted/50 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2 md:col-span-3">
                                    <Label htmlFor="siblingName">Sibling's Name</Label>
                                    <Input id="siblingName" name="siblingName" defaultValue={applicantData?.get('siblingName')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingClass">Class</Label>
                                    <Input id="siblingClass" name="siblingClass" defaultValue={applicantData?.get('siblingClass')?.toString()} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="siblingSection">Section</Label>
                                    <Input id="siblingSection" name="siblingSection" defaultValue={applicantData?.get('siblingSection')?.toString()} />
                                </div>
                            </div>
                        )}
                        <CardFooter className="p-0 pt-6">
                           <Button type="submit" size="lg" className="w-full">
                                Save and Preview <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
