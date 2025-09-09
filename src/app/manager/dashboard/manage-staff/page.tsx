

"use client";

import { useState, useEffect, useActionState, useTransition, ChangeEvent, useRef, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Trash2, Upload, Download, FileSpreadsheet } from 'lucide-react';
import { getStaffDirectory, addStaffMemberAction, updateStaffMemberAction, deleteStaffMemberAction, addSingleStaffMemberFromBulkAction } from '@/lib/actions';
import type { StaffMember, BulkStaffUploadData } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useFormStatus } from 'react-dom';
import { format, parse } from 'date-fns';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { cn } from '@/lib/utils';
import Papa from 'papaparse';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';


const staffMemberSchema = z.object({
    id: z.string().optional(),
    loginId: z.string().min(1, "Login ID is required"),
    password: z.string().optional(),
    firstName: z.string().min(1, "First name is required"),
    middleName: z.string().optional(),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email."),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(['Male', 'Female', 'Other'], { required_error: "Gender is required" }),
    maritalStatus: z.enum(['Single', 'Married', 'Other'], { required_error: "Marital status is required" }),
    role: z.string().min(1, "Role is required"),
    educationalQualification: z.string().min(1, "Qualification is required"),
    contactNumber: z.string().min(1, "Contact number is required"),
    alternateContactNumber: z.string().optional(),
    department: z.string().min(1, "Department is required"),
    experienceInYears: z.coerce.number().min(0, "Experience must be a positive number"),
    emergencyContactName: z.string().min(1, "Emergency contact name is required"),
    emergencyContactNumber: z.string().min(1, "Emergency contact number is required"),
});

type StaffFormData = z.infer<typeof staffMemberSchema>;

const schoolRoles = [
    "Principal", "Manager", "Accountant", "Teacher", "Librarian", 
    "Lab Assistant", "Office Staff", "Sports Coach", 
    "IT Administrator", "Support Staff"
];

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


function StaffForm({ editingStaff, onFormSubmit }: { editingStaff: StaffMember | null, onFormSubmit: (data: FormData) => void }) {
    const { register, handleSubmit, formState: { errors }, setValue, watch, control } = useForm<StaffFormData>({
        resolver: zodResolver(staffMemberSchema),
        defaultValues: {
            id: editingStaff?.id || undefined,
            loginId: editingStaff?.loginId || '',
            firstName: editingStaff?.firstName || '',
            lastName: editingStaff?.lastName || '',
            middleName: editingStaff?.middleName || '',
            email: editingStaff?.email || '',
            dateOfBirth: editingStaff?.dateOfBirth ? format(parse(editingStaff.dateOfBirth, 'yyyy-MM-dd', new Date()), 'yyyy-MM-dd') : '',
            gender: editingStaff?.gender,
            maritalStatus: editingStaff?.maritalStatus,
            role: editingStaff?.role,
            educationalQualification: editingStaff?.educationalQualification,
            contactNumber: editingStaff?.contactNumber,
            alternateContactNumber: editingStaff?.alternateContactNumber,
            department: editingStaff?.department,
            experienceInYears: editingStaff?.experienceInYears,
            emergencyContactName: editingStaff?.emergencyContactName,
            emergencyContactNumber: editingStaff?.emergencyContactNumber,
        },
        mode: 'onChange' // Validate on change
    });
    const { pending } = useFormStatus();
    const { toast } = useToast();

    const firstName = watch("firstName");
    const lastName = watch("lastName");
    const dateOfBirth = watch("dateOfBirth");
    
    const handleGenerateLoginId = () => {
        if (firstName && lastName) {
            const generatedId = `${firstName.toLowerCase()}.${lastName.charAt(0).toLowerCase()}`;
            setValue("loginId", generatedId, { shouldValidate: true });
        } else {
            toast({ title: "Cannot Generate ID", description: "Please enter a first and last name.", variant: "destructive" });
        }
    };

    const handleGeneratePassword = () => {
        if (firstName && dateOfBirth) {
            const namePart = firstName.slice(0, 4).toLowerCase().replace(/[^a-z]/g, 'a');
            const dobPart = format(new Date(dateOfBirth), 'ddMM');
            const generatedPassword = `${namePart.charAt(0).toUpperCase()}${namePart.slice(1)}${dobPart}@!`;
            setValue("password", generatedPassword, { shouldValidate: true });
        } else {
            toast({ title: "Cannot Generate Password", description: "Please enter a first name and date of birth.", variant: "destructive" });
        }
    };
    
    const processSubmit = (data: StaffFormData) => {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });
        onFormSubmit(formData);
    }

    return (
        <form onSubmit={handleSubmit(processSubmit)}>
            <div className="py-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" {...register("firstName")} className={cn(errors.firstName && "border-destructive")} />
                        {errors.firstName && <p className="text-sm text-destructive">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="middleName">Middle Name</Label>
                        <Input id="middleName" {...register("middleName")} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" {...register("lastName")} className={cn(errors.lastName && "border-destructive")} />
                        {errors.lastName && <p className="text-sm text-destructive">{errors.lastName.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} className={cn(errors.dateOfBirth && "border-destructive")} />
                        {errors.dateOfBirth && <p className="text-sm text-destructive">{errors.dateOfBirth.message}</p>}
                    </div>
                     <div className="space-y-1">
                        <Label htmlFor="gender">Gender</Label>
                        <Controller name="gender" control={control} render={({ field }) => (
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className={cn(errors.gender && "border-destructive")}><SelectValue placeholder="Select Gender" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        )} />
                        {errors.gender && <p className="text-sm text-destructive">{errors.gender.message}</p>}
                    </div>
                </div>
                
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="maritalStatus">Marital Status</Label>
                        <Controller name="maritalStatus" control={control} render={({ field }) => (
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className={cn(errors.maritalStatus && "border-destructive")}><SelectValue placeholder="Select Status" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Single">Single</SelectItem>
                                    <SelectItem value="Married">Married</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                         )} />
                         {errors.maritalStatus && <p className="text-sm text-destructive">{errors.maritalStatus.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="role">Role</Label>
                         <Controller name="role" control={control} render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className={cn(errors.role && "border-destructive")}><SelectValue placeholder="Select a role" /></SelectTrigger>
                                <SelectContent>
                                    {schoolRoles.map(role => (
                                        <SelectItem key={role} value={role}>{role}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                         )} />
                        {errors.role && <p className="text-sm text-destructive">{errors.role.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="department">Department</Label>
                        <Input id="department" placeholder="e.g., Mathematics, Science" {...register("department")} className={cn(errors.department && "border-destructive")} />
                        {errors.department && <p className="text-sm text-destructive">{errors.department.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="educationalQualification">Educational Qualification</Label>
                        <Input id="educationalQualification" {...register("educationalQualification")} className={cn(errors.educationalQualification && "border-destructive")} />
                        {errors.educationalQualification && <p className="text-sm text-destructive">{errors.educationalQualification.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label htmlFor="contactNumber">Contact Number</Label>
                        <Input id="contactNumber" type="tel" {...register("contactNumber")} className={cn(errors.contactNumber && "border-destructive")} />
                        {errors.contactNumber && <p className="text-sm text-destructive">{errors.contactNumber.message}</p>}
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="alternateContactNumber">Alternate Contact Number</Label>
                        <Input id="alternateContactNumber" type="tel" {...register("alternateContactNumber")} />
                    </div>
                </div>

                <div className="space-y-1">
                    <Label htmlFor="experienceInYears">Experience (in years)</Label>
                    <Input id="experienceInYears" type="number" {...register("experienceInYears")} className={cn(errors.experienceInYears && "border-destructive")} />
                    {errors.experienceInYears && <p className="text-sm text-destructive">{errors.experienceInYears.message}</p>}
                </div>
                
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Used for notifications" {...register("email")} className={cn(errors.email && "border-destructive")} />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                </div>

                <div className="border-t pt-4 mt-4 space-y-4">
                    <p className="text-sm font-semibold mb-2">Login Credentials</p>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="loginId">Login ID</Label>
                            {!editingStaff && (
                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGenerateLoginId}>
                                    Generate
                                </Button>
                            )}
                        </div>
                        <Input id="loginId" {...register("loginId")} readOnly={!!editingStaff} className={cn(errors.loginId && "border-destructive")} />
                        {errors.loginId && <p className="text-sm text-destructive">{errors.loginId.message}</p>}
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            {!editingStaff && (
                                <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={handleGeneratePassword}>
                                    Generate
                                </Button>
                            )}
                        </div>
                        <Input id="password" {...register("password")} placeholder={editingStaff ? "Leave blank to keep unchanged" : "Min. 6 characters"} />
                        {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                    </div>
                </div>

                <div className="border-t pt-4 mt-4">
                    <p className="text-sm font-semibold mb-2">Emergency Contact</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <Label htmlFor="emergencyContactName">Contact Name</Label>
                            <Input id="emergencyContactName" {...register("emergencyContactName")} className={cn(errors.emergencyContactName && "border-destructive")} />
                             {errors.emergencyContactName && <p className="text-sm text-destructive">{errors.emergencyContactName.message}</p>}
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="emergencyContactNumber">Contact Number</Label>
                            <Input id="emergencyContactNumber" type="tel" {...register("emergencyContactNumber")} className={cn(errors.emergencyContactNumber && "border-destructive")} />
                            {errors.emergencyContactNumber && <p className="text-sm text-destructive">{errors.emergencyContactNumber.message}</p>}
                        </div>
                    </div>
                </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" type="button">Cancel</Button>
                </DialogClose>
                 <Button type="submit" disabled={pending}>
                    {editingStaff 
                        ? (pending ? 'Saving...' : 'Save Changes')
                        : (pending ? 'Adding Staff...' : 'Add Staff')
                    }
                </Button>
            </DialogFooter>
        </form>
    );
}

function BulkUploadDialog({ open, onOpenChange, onUploadSuccess }: { open: boolean, onOpenChange: (open: boolean) => void, onUploadSuccess: () => void }) {
    const { toast } = useToast();
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Waiting for file...");
    const [file, setFile] = useState<File | null>(null);

    const handleDownloadTemplate = () => {
        const headers = [
            "firstName", "middleName", "lastName", "email", "dateOfBirth", "gender",
            "maritalStatus", "role", "educationalQualification",
            "contactNumber", "alternateContactNumber", "department", "experienceInYears",
            "emergencyContactName", "emergencyContactNumber"
        ];
        
        const csv = Papa.unparse([headers]);

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "staff_upload_template.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatusText(`File "${selectedFile.name}" selected. Ready to upload.`);
        }
    };
    
    const handleUpload = async () => {
        if (!file) {
            toast({ title: "No file selected", description: "Please select a CSV file to upload.", variant: "destructive" });
            return;
        }

        setIsProcessing(true);
        
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                const parsedData: BulkStaffUploadData[] = results.data as any;

                if (parsedData.length === 0) {
                    toast({ title: "Empty File", description: "The selected CSV file is empty or invalid.", variant: "destructive" });
                    resetDialog();
                    return;
                }

                setStatusText(`Parsed ${parsedData.length} records. Now creating staff members...`);
                let errorsCount = 0;
                const credentialsToDownload: { name: string, loginId: string, email: string, password_raw: string }[] = [];

                for (let i = 0; i < parsedData.length; i++) {
                    const record = parsedData[i];
                    setStatusText(`Processing record ${i + 1} of ${parsedData.length}...`);
                    try {
                        const result = await addSingleStaffMemberFromBulkAction(record);
                        if (result?.success && result.credentials) {
                            credentialsToDownload.push(result.credentials);
                        } else {
                            errorsCount++;
                            console.error(`Failed to process record ${i + 1}:`, result?.message);
                        }
                    } catch (e) {
                        errorsCount++;
                        console.error(`Error processing record ${i + 1}:`, e);
                    }
                    setProgress(((i + 1) / parsedData.length) * 100);
                }

                setStatusText(`Processing complete. ${credentialsToDownload.length} successful, ${errorsCount} failed.`);
                toast({
                    title: "Bulk Upload Complete",
                    description: `${credentialsToDownload.length} staff members created successfully. ${errorsCount > 0 ? `${errorsCount} records failed.` : ''}`,
                });

                if (credentialsToDownload.length > 0) {
                    downloadCredentials(credentialsToDownload);
                }
                
                onUploadSuccess();
                setTimeout(() => resetDialog(), 2000);
            },
            error: (error) => {
                toast({ title: "Parsing Error", description: `Failed to parse CSV file: ${error.message}`, variant: "destructive" });
                resetDialog();
            },
        });
    };
    
    const resetDialog = () => {
        onOpenChange(false);
        setFile(null);
        setProgress(0);
        setStatusText("Waiting for file...");
        setIsProcessing(false);
    };

    const downloadCredentials = (credentials: { name: string, loginId: string, email: string, password_raw: string }[]) => {
        const csv = Papa.unparse(credentials);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "new_staff_credentials.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { if (!isProcessing) onOpenChange(isOpen); }}>
            <DialogContent onInteractOutside={(e) => { if (isProcessing) e.preventDefault(); }}>
                <DialogHeader>
                    <DialogTitle>Bulk Staff Upload</DialogTitle>
                    <DialogDescription>
                        Add multiple staff members at once by uploading a CSV file.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-6">
                    <div className="space-y-2">
                        <Label>Step 1: Download Template</Label>
                        <p className="text-sm text-muted-foreground">
                            Download the CSV template and fill it with staff details.
                        </p>
                        <Button variant="outline" onClick={handleDownloadTemplate}>
                            <Download className="mr-2 h-4 w-4" /> Download CSV Template
                        </Button>
                         <div className="text-xs text-muted-foreground p-2 bg-muted rounded-md space-y-1">
                           <p><strong>Required Roles:</strong> {schoolRoles.join(', ')}.</p>
                           <p><strong>Date format:</strong> YYYY-MM-DD (e.g., 1990-05-15).</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Step 2: Select CSV File</Label>
                        <Input type="file" accept=".csv" onChange={handleFileSelect} disabled={isProcessing} />
                    </div>

                    {isProcessing && (
                        <div className="space-y-2 pt-4">
                            <Progress value={progress} />
                            <p className="text-center text-sm text-muted-foreground">
                                {statusText}
                            </p>
                        </div>
                    )}
                </div>
                 <DialogFooter>
                    <Button variant="outline" onClick={resetDialog} disabled={isProcessing}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={!file || isProcessing}>
                        {isProcessing ? 'Processing...' : 'Upload & Create Staff'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


export default function ManageStaffPage() {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
    const { toast } = useToast();
    
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [staffToDelete, setStaffToDelete] = useState<StaffMember | null>(null);
    const [deleteConfirmationText, setDeleteConfirmationText] = useState("");
    const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);

    const [isFetchPending, startFetchTransition] = useTransition();
    const [isActionPending, startActionTransition] = useTransition();
    const [searchTerm, setSearchTerm] = useState('');
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [selectedFields, setSelectedFields] = useState<Set<keyof StaffMember>>(
        new Set(['firstName', 'lastName', 'role', 'department', 'email', 'contactNumber'])
    );


    const fetchStaff = () => {
        startFetchTransition(() => {
            getStaffDirectory().then(setStaff);
        });
    }

    useEffect(() => {
        fetchStaff();
    }, []);
    
    const filteredStaff = useMemo(() => {
        return staff.filter(staffMember => {
            const fullName = [staffMember.firstName, staffMember.middleName, staffMember.lastName].filter(Boolean).join(' ').toLowerCase();
            return fullName.includes(searchTerm.toLowerCase()) ||
                   (staffMember.department && staffMember.department.toLowerCase().includes(searchTerm.toLowerCase())) ||
                   (staffMember.role && staffMember.role.toLowerCase().includes(searchTerm.toLowerCase()));
        });
    }, [staff, searchTerm]);


    const handleOpenAddModal = () => {
        setEditingStaff(null);
        setIsModalOpen(true);
    };
    
    const handleOpenEditModal = (staffMember: StaffMember) => {
        setEditingStaff(staffMember);
        setIsModalOpen(true);
    };

    const handleOpenDeleteModal = (staffMember: StaffMember) => {
        setStaffToDelete(staffMember);
        setIsDeleteAlertOpen(true);
    };
    
     const handleFormSubmit = (formData: FormData) => {
        startActionTransition(async () => {
            const action = editingStaff ? updateStaffMemberAction : addStaffMemberAction;
            const result = await action(null, formData);
            if (result.errors) {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: result.message });
                setIsModalOpen(false);
                setEditingStaff(null);
                fetchStaff();
            }
        });
    };

    const handleConfirmDelete = () => {
        if (!staffToDelete) return;

        startActionTransition(async () => {
            const result = await deleteStaffMemberAction(staffToDelete.id, staffToDelete.loginId);
            if (result.success) {
                toast({ title: 'Success', description: result.message });
                fetchStaff();
            } else {
                toast({ title: 'Error', description: result.message, variant: 'destructive' });
            }
            setIsDeleteAlertOpen(false);
            setStaffToDelete(null);
            setDeleteConfirmationText("");
        });
    };
    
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
            data: data.map(row => headers.map(header => row[header]))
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
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Staff Directory</CardTitle>
                            <CardDescription>A list of all current staff members.</CardDescription>
                        </div>
                        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2">
                            <Input
                                placeholder="Search by name, role, or department..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64"
                            />
                            <Button variant="outline" onClick={() => setIsExportModalOpen(true)} className="w-full sm:w-auto">
                                <Download className="mr-2 h-4 w-4"/>
                                Export
                            </Button>
                        </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                        <Button variant="outline" onClick={() => setIsBulkUploadModalOpen(true)}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" /> Bulk Staff Upload
                        </Button>
                        <Button onClick={handleOpenAddModal}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Staff
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto max-h-[600px]">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isFetchPending ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">Loading staff...</TableCell>
                                    </TableRow>
                                ) : filteredStaff.map((member) => {
                                    const fullName = [member.firstName, member.middleName, member.lastName].filter(Boolean).join(' ');
                                    return (
                                        <TableRow key={member.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={member.avatar} alt={fullName} />
                                                        <AvatarFallback>{member.firstName.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <span>{fullName}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{member.email}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{member.role}</Badge>
                                            </TableCell>
                                            <TableCell>{member.department}</TableCell>
                                            <TableCell>
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenEditModal(member)}>
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleOpenDeleteModal(member)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                                 {!isFetchPending && filteredStaff.length === 0 && (
                                     <TableRow>
                                         <TableCell colSpan={5} className="h-24 text-center">No staff found.</TableCell>
                                     </TableRow>
                                 )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingStaff ? 'Edit Staff Member' : 'Add New Staff'}</DialogTitle>
                        <DialogDescription>
                            {editingStaff ? 'Update the details for this staff member.' : 'Enter the details for the new staff member.'}
                        </DialogDescription>
                    </DialogHeader>
                    <StaffForm editingStaff={editingStaff} onFormSubmit={handleFormSubmit} />
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will move the staff member <span className="font-semibold">"{staffToDelete?.firstName} {staffToDelete?.lastName}"</span> to the 'oldstaff' archive and permanently delete their login access.
                            <br/><br/>
                            To confirm, please type <strong className="text-destructive">DELETE</strong> in the box below.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                     <Input
                        type="text"
                        value={deleteConfirmationText}
                        onChange={(e) => setDeleteConfirmationText(e.target.value)}
                        placeholder="Type DELETE to confirm"
                    />
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setDeleteConfirmationText("")}>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={deleteConfirmationText !== 'DELETE' || isActionPending}
                            className="bg-destructive hover:bg-destructive/90"
                        >
                            {isActionPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <BulkUploadDialog open={isBulkUploadModalOpen} onOpenChange={setIsBulkUploadModalOpen} onUploadSuccess={fetchStaff} />
            
            <Dialog open={isExportModalOpen} onOpenChange={setIsExportModalOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Export Staff Data</DialogTitle>
                        <DialogDescription>
                            Select the fields you want to include in the CSV export for the {filteredStaff.length} currently visible staff members.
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
