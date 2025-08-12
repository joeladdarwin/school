
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from 'lucide-react';
import type { StaffMember } from '@/lib/types';
import { getStaffDirectory } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { format, subMonths } from 'date-fns';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getSchoolName } from '@/lib/actions';


const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

const generatePayslip = (teacher: StaffMember, month: string, schoolName: string) => {
    const doc = new jsPDF();
    const salary = 50000 + (teacher.experienceInYears * 1500); // Mock salary calculation

    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(schoolName, 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(`Payslip for ${month}`, 105, 30, { align: 'center' });
    doc.setLineWidth(0.5);
    doc.line(14, 35, 196, 35);
    
    doc.setFontSize(12);
    autoTable(doc, {
        body: [
            ['Employee Name:', `${teacher.firstName} ${teacher.lastName}`],
            ['Department:', teacher.department],
            ['Role:', teacher.role],
        ],
        startY: 40,
        theme: 'plain',
        styles: { fontSize: 12 },
        columnStyles: { 0: { fontStyle: 'bold' } }
    });

    const lastTableY = (doc as any).lastAutoTable.finalY;

    autoTable(doc, {
        startY: lastTableY + 10,
        head: [['Description', 'Amount']],
        body: [
            ['Base Salary', formatCurrency(salary)],
            ['HRA', formatCurrency(salary * 0.2)],
            ['Medical Allowance', formatCurrency(1250)],
        ],
        foot: [['Net Salary', formatCurrency(salary + (salary * 0.2) + 1250)]],
        theme: 'striped',
        headStyles: { fillColor: [35, 40, 45] },
        footStyles: { fontStyle: 'bold', fillColor: [230, 230, 230], textColor: 0 },
    });

    doc.setFontSize(10);
    doc.text("This is a computer-generated payslip.", 14, (doc as any).lastAutoTable.finalY + 20);

    doc.save(`payslip_${teacher.firstName}_${month.replace(/\s/g, '_')}.pdf`);
};


export default function PersonalDetailsPage() {
    const [teacher, setTeacher] = useState<StaffMember | null>(null);
    const [loading, setLoading] = useState(true);
    const [schoolName, setSchoolName] = useState("St. Lassalle School");

    useEffect(() => {
        const teacherUsername = localStorage.getItem('teacherUsername');
        const fetchTeacher = async () => {
            const staff = await getStaffDirectory();
            let currentTeacher: StaffMember | undefined;
            if (teacherUsername) {
                currentTeacher = staff.find(t => t.loginId === teacherUsername);
            }
            setTeacher(currentTeacher || staff[0] || null);
            setLoading(false);
        }
        fetchTeacher();
    }, []);

    useEffect(() => {
        getSchoolName().then(setSchoolName);
    }, []);

    const leaveBalances = {
        casual: 12,
        sick: 10,
        earned: 5,
    };
    
    const payslipMonths = Array.from({ length: 6 }).map((_, i) => format(subMonths(new Date(), i), 'MMMM yyyy'));


    if (loading || !teacher) {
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
                 <Card>
                    <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                    <CardContent>
                        <Skeleton className="h-40 w-full" />
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    const { firstName, lastName, middleName, ...personalDetails } = teacher;
    const fullName = [firstName, middleName, lastName].filter(Boolean).join(' ');


    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Personal Dashboard</h1>
                <p className="mt-1 text-muted-foreground">
                    Your personal information, leave balances, and payslips.
                </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 items-start">
                 <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>{fullName}</CardTitle>
                        <CardDescription>{personalDetails.role}, {personalDetails.department} Department</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                       <p><strong>Date of Birth:</strong> {format(new Date(personalDetails.dateOfBirth), 'PPP')}</p>
                       <p><strong>Contact:</strong> {personalDetails.contactNumber}</p>
                       <p><strong>Experience:</strong> {personalDetails.experienceInYears} years</p>
                       <p><strong>Qualification:</strong> {personalDetails.educationalQualification}</p>
                       <p><strong>Emergency Contact:</strong> {personalDetails.emergencyContactName} ({personalDetails.emergencyContactNumber})</p>
                    </CardContent>
                </Card>

                 <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Leave Balances</CardTitle>
                        <CardDescription>Your available leaves for the current academic year.</CardDescription>
                    </CardHeader>
                     <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Leave Type</TableHead>
                                    <TableHead className="text-right">Days Remaining</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="font-medium">Casual Leave</TableCell>
                                    <TableCell className="text-right font-bold text-lg">{leaveBalances.casual}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Sick Leave</TableCell>
                                    <TableCell className="text-right font-bold text-lg">{leaveBalances.sick}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="font-medium">Earned Leave</TableCell>
                                    <TableCell className="text-right font-bold text-lg">{leaveBalances.earned}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Monthly Payslips</CardTitle>
                    <CardDescription>Download your payslips for the last six months.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Month</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payslipMonths.map(month => (
                                <TableRow key={month}>
                                    <TableCell className="font-medium">{month}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm" onClick={() => generatePayslip(teacher, month, schoolName)}>
                                            <Download className="mr-2 h-4 w-4" />
                                            Download
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
}

    