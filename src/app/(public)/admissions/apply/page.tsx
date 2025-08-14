
'use client';

import { useState, useEffect } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import { format } from 'date-fns';
import Image from 'next/image';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const applicantSchema = z.object({
  applyingForClass: z.string().min(1, 'Applying for Class is required.'),
  firstName: z.string().min(1, 'First name is required.'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name is required.'),
  dateOfBirth: z.string().min(1, 'Date of Birth is required.'),
  bloodGroup: z.string().min(1, 'Blood Group is required.'),
  caste: z.string().min(1, 'Caste is required.'),
  community: z.string().min(1, 'Community is required.'),
  fatherGuardianName: z.string().min(1, "Father's name is required."),
  motherName: z.string().min(1, "Mother's name is required."),
  fatherOccupation: z.string().min(1, "Father's occupation is required."),
  motherOccupation: z.string().min(1, "Mother's occupation is required."),
  fatherSalary: z.coerce.number().min(0, "Salary must be a positive number.").optional(),
  motherSalary: z.coerce.number().min(0, "Salary must be a positive number.").optional(),
  fatherEducationalQualification: z.string().min(1, "Father's qualification is required."),
  motherEducationalQualification: z.string().min(1, "Mother's qualification is required."),
  address: z.string().min(10, "Address must be at least 10 characters long."),
  contactName: z.string().min(1, 'Emergency contact name is required.'),
  contactNumber: z.string().min(10, 'A valid 10-digit phone number is required.').max(10, 'A valid 10-digit phone number is required.'),
  alternateContactNumber: z.string().optional(),
  hasSibling: z.enum(['yes', 'no']),
  siblingName: z.string().optional(),
  siblingClass: z.string().optional(),
  siblingSection: z.string().optional(),
}).refine(data => data.hasSibling === 'no' || (data.siblingName && data.siblingClass && data.siblingSection), {
    message: "Sibling details are required when 'Yes' is selected.",
    path: ["siblingName"],
});

type ApplicantFormData = z.infer<typeof applicantSchema>;

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const communityCategories = ["OC", "BC", "MBC", "SC", "ST"];

export default function OnlineApplicationPage() {
    const { toast } = useToast();
    const [state, setState] = useState<{ message: string | null, referenceId?: string | null, errors?: any }>({ message: null });
    const [step, setStep] = useState('form');
    const [applicantData, setApplicantData] = useState<ApplicantFormData | null>(null);
    const [allClasses, setAllClasses] = useState<string[]>([]);

    const formMethods = useForm<ApplicantFormData>({
        resolver: zodResolver(applicantSchema),
        mode: 'onBlur',
        defaultValues: {
            applyingForClass: '',
            firstName: '',
            middleName: '',
            lastName: '',
            dateOfBirth: '',
            bloodGroup: '',
            caste: '',
            community: '',
            fatherGuardianName: '',
            motherName: '',
            fatherOccupation: '',
            motherOccupation: '',
            fatherSalary: 0,
            motherSalary: 0,
            fatherEducationalQualification: '',
            motherEducationalQualification: '',
            address: '',
            contactName: '',
            contactNumber: '',
            alternateContactNumber: '',
            hasSibling: 'no',
            siblingName: '',
            siblingClass: '',
            siblingSection: '',
        },
    });

    useEffect(() => {
        getClasses().then(classes => {
            const uniqueStandards = [...new Set(classes.map(c => c.name.split(',')[0].trim()))];
            setAllClasses(uniqueStandards);
        });
    }, []);
    
    const handleSaveAndPreview = (data: ApplicantFormData) => {
        setApplicantData(data);
        setStep('preview');
    };

    const handleConfirmAndPay = () => {
        setStep('payment');
    };
    
    const handleMakePayment = async () => {
        if (applicantData) {
            const formData = new FormData();
            Object.entries(applicantData).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    formData.append(key, String(value));
                }
            });

            const result = await addApplicantAction(state, formData);
            setState(result);
            if (!result.errors) {
                 setStep('submitted');
            } else {
                 toast({ title: 'Error', description: result.message, variant: 'destructive' });
            }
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
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=school@upi&pn=School%20Fee&am=500`}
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
                            Confirm Payment &amp; Submit Application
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
        const DetailRow = ({ label, value }: { label: string, value: string | number | undefined | null }) => (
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
                            <dl><DetailRow label="Applying for Class" value={applicantData.applyingForClass} /></dl>
                        </div>
                        <div className="space-y-2">
                             <h3 className="font-semibold text-lg">Student Details</h3>
                             <dl>
                                <DetailRow label="Full Name" value={[applicantData.firstName, applicantData.middleName, applicantData.lastName].filter(Boolean).join(' ')} />
                                <DetailRow label="Date of Birth" value={applicantData.dateOfBirth ? format(new Date(applicantData.dateOfBirth), 'PPP') : 'N/A'} />
                                <DetailRow label="Blood Group" value={applicantData.bloodGroup} />
                                <DetailRow label="Caste" value={applicantData.caste} />
                                <DetailRow label="Community" value={applicantData.community} />
                             </dl>
                        </div>
                         <div className="space-y-2">
                             <h3 className="font-semibold text-lg">Parent/Guardian Details</h3>
                             <dl>
                                <DetailRow label="Father's Name" value={applicantData.fatherGuardianName} />
                                <DetailRow label="Mother's Name" value={applicantData.motherName} />
                                <DetailRow label="Father's Occupation" value={applicantData.fatherOccupation} />
                                <DetailRow label="Mother's Occupation" value={applicantData.motherOccupation} />
                                <DetailRow label="Father's Annual Salary" value={applicantData.fatherSalary ? `₹ ${applicantData.fatherSalary}` : ''} />
                                <DetailRow label="Mother's Annual Salary" value={applicantData.motherSalary ? `₹ ${applicantData.motherSalary}` : ''} />
                                <DetailRow label="Father's Qualification" value={applicantData.fatherEducationalQualification} />
                                <DetailRow label="Mother's Qualification" value={applicantData.motherEducationalQualification} />
                             </dl>
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold text-lg">Contact &amp; Address</h3>
                            <dl>
                                <DetailRow label="Address" value={applicantData.address} />
                                <DetailRow label="Emergency Contact Name" value={applicantData.contactName} />
                                <DetailRow label="Emergency Contact Number" value={applicantData.contactNumber} />
                                <DetailRow label="Alternate Contact Number" value={applicantData.alternateContactNumber} />
                            </dl>
                        </div>
                        {applicantData.hasSibling === 'yes' && (
                             <div className="space-y-2">
                                <h3 className="font-semibold text-lg">Sibling Information</h3>
                                <dl>
                                    <DetailRow label="Sibling's Name" value={applicantData.siblingName} />
                                    <DetailRow label="Sibling's Class" value={applicantData.siblingClass} />
                                    <DetailRow label="Sibling's Section" value={applicantData.siblingSection} />
                                </dl>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex justify-end gap-4">
                        <Button variant="outline" onClick={() => setStep('form')}><Edit className="mr-2 h-4 w-4" /> Edit Application</Button>
                        <Button onClick={handleConfirmAndPay}><ArrowRight className="mr-2 h-4 w-4" /> Confirm &amp; Proceed to Pay</Button>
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
                    <FormProvider {...formMethods}>
                    <form onSubmit={formMethods.handleSubmit(handleSaveAndPreview)} className="space-y-8">
                        <div className="border-b pb-6">
                             <h3 className="text-lg font-medium mb-4">Academic Details</h3>
                             <FormField
                                control={formMethods.control}
                                name="applyingForClass"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Applying for Class</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select a class" /></SelectTrigger>
                                        </FormControl>
                                        <SelectContent>{allClasses.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                             />
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Student Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField control={formMethods.control} name="firstName" render={({ field }) => (<FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="middleName" render={({ field }) => (<FormItem><FormLabel>Middle Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="lastName" render={({ field }) => (<FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <FormField control={formMethods.control} name="dateOfBirth" render={({ field }) => (<FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="bloodGroup" render={({ field }) => (<FormItem><FormLabel>Blood Group</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Blood Group" /></SelectTrigger></FormControl><SelectContent>{bloodGroups.map((group) => (<SelectItem key={group} value={group}>{group}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                               <FormField control={formMethods.control} name="caste" render={({ field }) => (<FormItem><FormLabel>Caste</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                               <FormField control={formMethods.control} name="community" render={({ field }) => (<FormItem><FormLabel>Community</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Community" /></SelectTrigger></FormControl><SelectContent>{communityCategories.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
                            </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Parent/Guardian Details</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={formMethods.control} name="fatherGuardianName" render={({ field }) => (<FormItem><FormLabel>Father's Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="motherName" render={({ field }) => (<FormItem><FormLabel>Mother's Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <FormField control={formMethods.control} name="fatherOccupation" render={({ field }) => (<FormItem><FormLabel>Father's Occupation</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="motherOccupation" render={({ field }) => (<FormItem><FormLabel>Mother's Occupation</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <FormField control={formMethods.control} name="fatherSalary" render={({ field }) => (<FormItem><FormLabel>Father's Annual Salary</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="motherSalary" render={({ field }) => (<FormItem><FormLabel>Mother's Annual Salary</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <FormField control={formMethods.control} name="fatherEducationalQualification" render={({ field }) => (<FormItem><FormLabel>Father's Qualification</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="motherEducationalQualification" render={({ field }) => (<FormItem><FormLabel>Mother's Qualification</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                        </div>

                        <div className="border-b pb-6">
                            <h3 className="text-lg font-medium mb-4">Contact &amp; Address</h3>
                             <FormField control={formMethods.control} name="address" render={({ field }) => (<FormItem><FormLabel>Address</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                <FormField control={formMethods.control} name="contactName" render={({ field }) => (<FormItem><FormLabel>Emergency Contact Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="contactNumber" render={({ field }) => (<FormItem><FormLabel>Emergency Contact Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <div className="mt-4"><FormField control={formMethods.control} name="alternateContactNumber" render={({ field }) => (<FormItem><FormLabel>Alternate Contact Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} /></div>
                        </div>
                        
                        <FormField
                            control={formMethods.control}
                            name="hasSibling"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Any Siblings in Our School?</FormLabel>
                                <FormControl>
                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value="yes" /></FormControl>
                                            <FormLabel className="font-normal">Yes</FormLabel>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value="no" /></FormControl>
                                            <FormLabel className="font-normal">No</FormLabel>
                                        </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        {formMethods.watch('hasSibling') === 'yes' && (
                            <div className="p-4 bg-muted/50 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
                               <div className="md:col-span-3"><FormField control={formMethods.control} name="siblingName" render={({ field }) => (<FormItem><FormLabel>Sibling's Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} /></div>
                                <FormField control={formMethods.control} name="siblingClass" render={({ field }) => (<FormItem><FormLabel>Class</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={formMethods.control} name="siblingSection" render={({ field }) => (<FormItem><FormLabel>Section</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                        )}
                        <CardFooter className="p-0 pt-6">
                           <Button type="submit" size="lg" className="w-full">
                                Save and Preview <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </form>
                    </FormProvider>
                </CardContent>
            </Card>
        </div>
    )
}
