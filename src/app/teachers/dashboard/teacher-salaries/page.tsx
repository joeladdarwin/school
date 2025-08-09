
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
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
import { mockStaffDirectory, mockSalaryChangeRequests } from "@/lib/mock-data";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { addMonths, format, subMonths } from 'date-fns';
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, ChevronRight, Receipt, Edit, History, Info, Settings } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { StaffMember, SalaryChangeRequest } from '@/lib/types';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';


type SalaryStatus = 'Paid' | 'Pending' | 'Processing';
type StaffSalary = StaffMember & { salary: number; status: SalaryStatus; paidOn?: string; presentDays: number; };
type PayCycleOption = 'start_of_month' | 'specific_date' | 'last_working_day' | 'last_day_of_month';

// This function now generates data for a specific month
const generateSalaryDataForMonth = (month: Date): StaffSalary[] => {
    const getWorkingDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const monthIndex = date.getMonth();
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
        let count = 0;
        for (let day = 1; day <= daysInMonth; day++) {
            const currentDate = new Date(year, monthIndex, day);
            const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 6 = Saturday
            if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                count++;
            }
        }
        return count;
    };
    const workingDays = getWorkingDaysInMonth(month);

    const today = new Date();
    const isCurrentMonth = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
    const isPastMonth = month.getFullYear() < today.getFullYear() || (month.getFullYear() === today.getFullYear() && month.getMonth() < today.getMonth());


    return mockStaffDirectory.map(staff => {
        const seed = parseInt(staff.id.replace(/\D/g, '')) + month.getMonth() + month.getFullYear();
        
        let status: SalaryStatus = 'Pending';
        let paidOn: string | undefined;

        if (isPastMonth) {
            status = 'Paid';
            const paidDate = new Date(month.getFullYear(), month.getMonth(), 5 + (seed % 10));
            paidOn = format(paidDate, 'yyyy-MM-dd');
        } else if (isCurrentMonth) {
            status = 'Pending';
        }

        const absentDays = Math.floor((seed % 5) * 0.5); // 0, 0, 1, 1, 2
        const presentDays = Math.max(0, workingDays - absentDays);

        return {
            ...staff,
            salary: 50000 + (staff.experienceInYears * 1500),
            status,
            paidOn,
            presentDays,
        };
    });
};

export default function TeacherSalariesPage() {
    const { toast } = useToast();
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [staffSalaries, setStaffSalaries] = useState<StaffSalary[]>([]);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const [workingDays, setWorkingDays] = useState(0);

    // State for salary change requests
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<StaffSalary | null>(null);
    const [editingRequest, setEditingRequest] = useState<SalaryChangeRequest | null>(null);
    const [newSalary, setNewSalary] = useState('');
    const [changeReason, setChangeReason] = useState('');
    const [salaryRequests, setSalaryRequests] = useState<SalaryChangeRequest[]>(mockSalaryChangeRequests);

    // Pay cycle state
    const [isPayCycleModalOpen, setIsPayCycleModalOpen] = useState(false);
    const [payCycleOption, setPayCycleOption] = useState<PayCycleOption>('last_working_day');
    const [payCycleDate, setPayCycleDate] = useState<number>(1);

     useEffect(() => {
        setStaffSalaries(generateSalaryDataForMonth(currentMonth));
        setSelectedIds(new Set()); // Clear selection on month change
        
        const getWorkingDaysInMonth = (date: Date) => {
            const year = date.getFullYear();
            const month = date.getMonth();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            let count = 0;
            for (let day = 1; day <= daysInMonth; day++) {
                const currentDate = new Date(year, month, day);
                const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 6 = Saturday
                if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                    count++;
                }
            }
            return count;
        };

        setWorkingDays(getWorkingDaysInMonth(currentMonth));

    }, [currentMonth]);
    
    const uniqueDepartments = useMemo(() => ['All', ...new Set(mockStaffDirectory.map(s => s.department))], []);
    
    const filteredStaff = useMemo(() => {
        return staffSalaries.filter(staff => {
            const fullName = `${staff.firstName} ${staff.lastName}`.toLowerCase();
            const searchLower = searchTerm.toLowerCase();

            const matchesSearch = fullName.includes(searchLower);
            const matchesDept = departmentFilter === 'All' || staff.department === departmentFilter;
            
            return matchesSearch && matchesDept;
        });
    }, [staffSalaries, searchTerm, departmentFilter]);
    
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);
    
    const handleStatusUpdate = (ids: string[], status: SalaryStatus) => {
        setStaffSalaries(prev =>
            prev.map(staff => {
                if (ids.includes(staff.id)) {
                    return { ...staff, status, paidOn: status === 'Paid' ? format(new Date(), 'yyyy-MM-dd') : staff.paidOn };
                }
                return staff;
            })
        );
    };

    const handleProcessSalaries = (idsToProcess: string[]) => {
        handleStatusUpdate(idsToProcess, 'Paid');
        toast({
            title: "Salaries Processed",
            description: `${idsToProcess.length} salar${idsToProcess.length > 1 ? 'ies' : 'y'} for ${format(currentMonth, 'MMMM yyyy')} marked as paid.`,
        });
        setSelectedIds(new Set());
    };
    
    const handleGeneratePayslip = (staff: StaffSalary) => {
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text("St. Lassalle School", 105, 20, { align: 'center' });
        doc.setFontSize(16);
        doc.setFont('helvetica', 'normal');
        doc.text(`Payslip for ${format(currentMonth, 'MMMM yyyy')}`, 105, 30, { align: 'center' });
        doc.setLineWidth(0.5);
        doc.line(14, 35, 196, 35);
        
        doc.setFontSize(12);
        autoTable(doc, {
            body: [
                ['Employee Name:', `${staff.firstName} ${staff.lastName}`],
                ['Department:', staff.department],
                ['Role:', staff.role],
                ['Paid On:', staff.paidOn ? format(new Date(staff.paidOn), 'PPP') : 'N/A'],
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
                ['Base Salary', formatCurrency(staff.salary)],
            ],
            foot: [['Net Salary', formatCurrency(staff.salary)]],
            theme: 'striped',
            headStyles: { fillColor: [35, 40, 45] },
            footStyles: { fontStyle: 'bold', fillColor: [230, 230, 230], textColor: 0 },
        });

        doc.setFontSize(10);
        doc.text("This is a computer-generated payslip.", 14, (doc as any).lastAutoTable.finalY + 20);

        doc.save(`payslip_${staff.firstName}_${staff.lastName}_${format(currentMonth, 'MM_yyyy')}.pdf`);
    };

    const toggleSelection = (id: string) => {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };
    
    const toggleSelectAll = () => {
        if (selectedIds.size === filteredStaff.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(filteredStaff.map(s => s.id)));
        }
    };
    
    const openEditModalForNewRequest = (staff: StaffSalary) => {
        setEditingStaff(staff);
        setEditingRequest(null);
        setNewSalary('');
        setChangeReason('');
        setIsEditModalOpen(true);
    };

    const openEditModalForExistingRequest = (request: SalaryChangeRequest) => {
        const staffMember = staffSalaries.find(s => s.id === request.teacherId);
        setEditingStaff(staffMember || null);
        setEditingRequest(request);
        setNewSalary(String(request.requestedSalary));
        setChangeReason(request.reason);
        setIsHistoryModalOpen(false);
        setIsEditModalOpen(true);
    }

    const handleSubmitSalaryChange = () => {
        if ((!editingStaff && !editingRequest) || !newSalary || !changeReason) {
            toast({
                title: "Incomplete Form",
                description: "Please enter the new salary and a reason for the change.",
                variant: "destructive",
            });
            return;
        }

        if (editingRequest) { // Editing an existing request
            setSalaryRequests(prev => prev.map(req => 
                req.id === editingRequest.id 
                ? { ...req, requestedSalary: Number(newSalary), reason: changeReason }
                : req
            ));
             toast({
                title: "Request Updated",
                description: `Salary change request for ${editingRequest.teacherName} has been updated.`,
            });

        } else if (editingStaff) { // Creating a new request
            const newRequest: SalaryChangeRequest = {
                id: `scr-${Date.now()}`,
                teacherId: editingStaff.id,
                teacherName: `${editingStaff.firstName} ${editingStaff.lastName}`,
                currentSalary: editingStaff.salary,
                requestedSalary: Number(newSalary),
                reason: changeReason,
                status: 'Pending',
                requestedDate: new Date().toISOString(),
            };
            setSalaryRequests(prev => [newRequest, ...prev]);
            toast({
                title: "Request Submitted",
                description: `Salary change request for ${editingStaff.firstName} ${editingStaff.lastName} has been sent for approval.`,
            });
        }
        setIsEditModalOpen(false);
    };
    
    const handleSavePayCycle = () => {
        console.log("Saving pay cycle:", { option: payCycleOption, date: payCycleDate });
        toast({
            title: "Pay Cycle Updated",
            description: "The new pay cycle configuration has been saved.",
        });
        setIsPayCycleModalOpen(false);
    };


    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Teacher Salaries</h1>
                <p className="mt-1 text-muted-foreground">
                    Manage and process monthly salaries for all staff members.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                                <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <CardTitle className="text-center w-48">{format(currentMonth, 'MMMM yyyy')}</CardTitle>
                                <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} disabled={currentMonth.getMonth() === new Date().getMonth() && currentMonth.getFullYear() === new Date().getFullYear()}>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                                <Badge variant="secondary" className="ml-2 text-base py-1 px-3">
                                    Total Working Days: {workingDays}
                                </Badge>
                            </div>
                            <CardDescription>View staff salaries and process payments.</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            {selectedIds.size > 0 && (
                                <Button onClick={() => handleProcessSalaries(Array.from(selectedIds))}>
                                    Process ({selectedIds.size}) Selected
                                </Button>
                            )}
                             <Button variant="secondary" onClick={() => setIsHistoryModalOpen(true)}>
                                <History className="mr-2 h-4 w-4"/> View Request History
                            </Button>
                            <Button variant="secondary" onClick={() => setIsPayCycleModalOpen(true)}>
                                <Settings className="mr-2 h-4 w-4"/> Change Pay Cycle
                            </Button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-2 mt-4 pt-4 border-t">
                        <Input
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-sm"
                        />
                        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                            <SelectTrigger className="w-full md:w-[200px]">
                                <SelectValue placeholder="Filter by department" />
                            </SelectTrigger>
                            <SelectContent>
                                {uniqueDepartments.map(dept => (
                                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50px]">
                                        <Checkbox
                                            checked={selectedIds.size === filteredStaff.length && filteredStaff.length > 0}
                                            onCheckedChange={toggleSelectAll}
                                        />
                                    </TableHead>
                                    <TableHead>Teacher Name</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Present Days</TableHead>
                                    <TableHead>Salary Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredStaff.length > 0 ? filteredStaff.map((staff) => (
                                    <TableRow key={staff.id} data-state={selectedIds.has(staff.id) && "selected"}>
                                        <TableCell>
                                            <Checkbox
                                                checked={selectedIds.has(staff.id)}
                                                onCheckedChange={() => toggleSelection(staff.id)}
                                            />
                                        </TableCell>
                                        <TableCell className="font-medium">{staff.firstName} {staff.lastName}</TableCell>
                                        <TableCell>{staff.department}</TableCell>
                                        <TableCell>{staff.presentDays}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                {formatCurrency(staff.salary)}
                                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => openEditModalForNewRequest(staff)}>
                                                    <Edit className="h-3 w-3 text-muted-foreground" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={cn({
                                                'bg-green-500 text-white hover:bg-green-600': staff.status === 'Paid',
                                                'bg-yellow-500 text-white hover:bg-yellow-600': staff.status === 'Pending',
                                                'bg-blue-500 text-white hover:bg-blue-600': staff.status === 'Processing',
                                            })}>{staff.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {staff.status === 'Pending' && (
                                                <Button size="sm" onClick={() => handleProcessSalaries([staff.id])}>Process Salary</Button>
                                            )}
                                            {staff.status === 'Paid' && (
                                                <Button size="sm" variant="outline" onClick={() => handleGeneratePayslip(staff)}>
                                                    <Receipt className="mr-2 h-4 w-4" />
                                                    Payslip
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="h-24 text-center">
                                            No staff found for the current filters.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
                <CardFooter>
                    <div className="text-xs text-muted-foreground">
                        {selectedIds.size} of {filteredStaff.length} staff selected.
                    </div>
                </CardFooter>
            </Card>

            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                 <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingRequest ? 'Edit' : 'Request'} Salary Change for {editingStaff?.firstName} {editingStaff?.lastName}</DialogTitle>
                        <DialogDescription>
                            The current salary is {formatCurrency(editingStaff?.salary || 0)}. Submit a request for the principal's approval.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="newSalary">New Salary Amount (INR)</Label>
                            <Input id="newSalary" type="number" value={newSalary} onChange={(e) => setNewSalary(e.target.value)} placeholder="e.g. 55000"/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="changeReason">Reason for Change</Label>
                            <Textarea id="changeReason" value={changeReason} onChange={(e) => setChangeReason(e.target.value)} placeholder="e.g., Annual increment, promotion, etc."/>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSubmitSalaryChange}>Submit Request</Button>
                    </DialogFooter>
                 </DialogContent>
            </Dialog>

            <Dialog open={isHistoryModalOpen} onOpenChange={setIsHistoryModalOpen}>
                 <DialogContent className="max-w-4xl">
                    <DialogHeader>
                        <DialogTitle>Salary Change Request History</DialogTitle>
                        <DialogDescription>A log of all submitted salary change requests.</DialogDescription>
                    </DialogHeader>
                     <div className="max-h-[60vh] overflow-y-auto">
                         <TooltipProvider>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Teacher</TableHead>
                                        <TableHead>Current Salary</TableHead>
                                        <TableHead>Requested Salary</TableHead>
                                        <TableHead>Reason</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {salaryRequests.map(req => (
                                        <TableRow key={req.id}>
                                            <TableCell>{req.teacherName}</TableCell>
                                            <TableCell>{formatCurrency(req.currentSalary)}</TableCell>
                                            <TableCell>{formatCurrency(req.requestedSalary)}</TableCell>
                                            <TableCell className="max-w-xs truncate">{req.reason}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Badge className={cn({
                                                        "bg-green-500 text-white": req.status === 'Approved',
                                                        "bg-yellow-500 text-white": req.status === 'Pending',
                                                        "bg-red-500 text-white": req.status === 'Rejected',
                                                    })}>{req.status}</Badge>
                                                    {req.status === 'Approved' && req.approvedDate && (
                                                        <Tooltip>
                                                            <TooltipTrigger asChild>
                                                                <Info className="h-4 w-4 text-muted-foreground cursor-pointer"/>
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>Approved on: {format(new Date(req.approvedDate), 'PPP')}</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {req.status === 'Pending' && (
                                                    <Button variant="ghost" size="icon" onClick={() => openEditModalForExistingRequest(req)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                         </TooltipProvider>
                     </div>
                 </DialogContent>
            </Dialog>
            
             <Dialog open={isPayCycleModalOpen} onOpenChange={setIsPayCycleModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Change Pay Cycle</DialogTitle>
                        <DialogDescription>
                            Configure when the monthly salary is processed. This will affect when the status changes from 'Pending' to 'Paid'.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <RadioGroup value={payCycleOption} onValueChange={(value) => setPayCycleOption(value as PayCycleOption)} className="space-y-2">
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="start_of_month" id="start_of_month" />
                                <Label htmlFor="start_of_month">Start of the Month</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="last_working_day" id="last_working_day" />
                                <Label htmlFor="last_working_day">Last Working Day of the Month</Label>
                            </div>
                             <div className="flex items-center space-x-2">
                                <RadioGroupItem value="last_day_of_month" id="last_day_of_month" />
                                <Label htmlFor="last_day_of_month">Last Day of the Month</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="specific_date" id="specific_date" />
                                <Label htmlFor="specific_date" className="flex-grow">Specific Date</Label>
                                {payCycleOption === 'specific_date' && (
                                     <Select value={String(payCycleDate)} onValueChange={(value) => setPayCycleDate(Number(value))}>
                                        <SelectTrigger className="w-[120px]">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({ length: 28 }, (_, i) => i + 1).map(day => (
                                                <SelectItem key={day} value={String(day)}>{day}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>
                        </RadioGroup>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSavePayCycle}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
