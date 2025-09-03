
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { Student, TeacherClass } from '@/lib/types';
import { getClasses } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { User, Heart, Phone, Home, Shield, Users } from 'lucide-react';

function DetailRow({ label, value }: { label: string; value: string | undefined | null }) {
    return (
        <div className="flex justify-between py-2 border-b">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium text-right">{value || 'N/A'}</dd>
        </div>
    )
}

export default function PersonalDetailsPage() {
    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);
    const [allClasses, setAllClasses] = useState<TeacherClass[]>([]);

    useEffect(() => {
        const fetchStudentData = async () => {
            setLoading(true);
            const studentUsername = localStorage.getItem('studentUsername');
            const classes = await getClasses();
            setAllClasses(classes);
            
            if (studentUsername) {
                let foundStudent: Student | undefined;
                for (const cls of classes) {
                    foundStudent = cls.students.find(s => s.loginId === studentUsername);
                    if (foundStudent) {
                        foundStudent.className = cls.name;
                        break;
                    }
                }
                setStudent(foundStudent || null);
            }
            setLoading(false);
        };
        fetchStudentData();
    }, []);

    if (loading || !student) {
        return (
            <div className="space-y-8">
                 <Skeleton className="h-8 w-1/3" />
                 <div className="grid md:grid-cols-2 gap-8">
                     <Card>
                         <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                         <CardContent className="space-y-4">
                             <Skeleton className="h-4 w-full" />
                             <Skeleton className="h-4 w-full" />
                             <Skeleton className="h-4 w-2/3" />
                         </CardContent>
                     </Card>
                      <Card>
                         <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                         <CardContent className="space-y-4">
                             <Skeleton className="h-4 w-full" />
                             <Skeleton className="h-4 w-full" />
                             <Skeleton className="h-4 w-2/3" />
                         </CardContent>
                     </Card>
                 </div>
            </div>
        );
    }
    
    const { name, ...personalDetails } = student;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">My Profile</h1>
                <p className="mt-1 text-muted-foreground">
                    Your personal information on record.
                </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                 <Card className="lg:col-span-1">
                    <CardHeader className="items-center text-center">
                        <div className="relative w-24 h-24 rounded-full border-4 border-primary/20 bg-muted mb-2">
                           <User className="w-12 h-12 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <CardTitle>{name}</CardTitle>
                        <CardDescription>Roll No: {personalDetails.rollNumber} | Class: {personalDetails.className}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm">
                        <dl className="space-y-2">
                             <DetailRow label="Date of Birth" value={personalDetails.dateOfBirth ? format(new Date(personalDetails.dateOfBirth), 'PPP') : null} />
                             <DetailRow label="Blood Group" value={personalDetails.bloodGroup} />
                             <DetailRow label="Caste" value={personalDetails.caste} />
                             <DetailRow label="Community" value={personalDetails.community} />
                             <DetailRow label="Father/Guardian" value={personalDetails.fatherGuardianName} />
                        </dl>
                    </CardContent>
                </Card>

                 <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <Phone className="h-6 w-6 text-primary" />
                                <CardTitle>Contact Information</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                           <dl className="space-y-2 text-sm">
                               <DetailRow label="Contact Number" value={personalDetails.contactNumber} />
                               <DetailRow label="Alternate Number" value={personalDetails.alternateContactNumber} />
                           </dl>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <Home className="h-6 w-6 text-primary" />
                                <CardTitle>Address</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm text-muted-foreground">{personalDetails.address}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <Shield className="h-6 w-6 text-primary" />
                                <CardTitle>Emergency Contact</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <dl className="space-y-2 text-sm">
                               <DetailRow label="Contact Name" value={personalDetails.contactName} />
                               <DetailRow label="Contact Number" value={personalDetails.emergencyContactNumber} />
                           </dl>
                        </CardContent>
                    </Card>
                    {student.hasSibling === 'yes' && (
                         <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <Users className="h-6 w-6 text-primary" />
                                    <CardTitle>Sibling Information</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <dl className="space-y-2 text-sm">
                                <DetailRow label="Sibling Name" value={student.siblingName} />
                                <DetailRow label="Sibling Class" value={`${student.siblingClass}, ${student.siblingSection}`} />
                            </dl>
                            </CardContent>
                        </Card>
                    )}
                 </div>
            </div>
        </div>
    );
}
