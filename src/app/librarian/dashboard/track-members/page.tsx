
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { getStaffDirectory, getTeacherClasses } from '@/lib/actions';
import { mockBooks, mockBookIssuances } from '@/lib/mock-data';
import type { Student, StaffMember, Book, BookIssuance, TeacherClass } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlusCircle, Undo2, AlertTriangle } from 'lucide-react';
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
  DialogTrigger
} from "@/components/ui/dialog";
import { useToast } from '@/hooks/use-toast';
import { format, parseISO, addDays, isPast, differenceInDays } from 'date-fns';

type Member = {
    id: string;
    name: string;
    type: 'Student' | 'Staff';
    details: string; // e.g., "Std 10, A Section" or "Teacher, English"
};

export default function TrackMembersPage() {
    const [books, setBooks] = useState<Book[]>(mockBooks);
    const [issuances, setIssuances] = useState<BookIssuance[]>(mockBookIssuances);
    const [selectedMemberId, setSelectedMemberId] = useState<string | undefined>();
    const { toast } = useToast();

    // State for Issue Book Modal
    const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
    const [selectedBookId, setSelectedBookId] = useState<string | undefined>();

    const [allMembers, setAllMembers] = useState<Member[]>([]);
    
    useEffect(() => {
        const fetchMembers = async () => {
            const teacherClasses = await getTeacherClasses();
            const staffDirectory = await getStaffDirectory();
            const students = teacherClasses.flatMap(c => 
                c.students.map(s => ({
                    id: s.id,
                    name: s.name,
                    type: 'Student' as 'Student',
                    details: c.name
                }))
            );
            const staff = staffDirectory.map(s => ({
                id: s.id,
                name: `${s.firstName} ${s.lastName}`,
                type: 'Staff' as 'Staff',
                details: `${s.role}, ${s.department}`
            }));
            setAllMembers([...students, ...staff].sort((a, b) => a.name.localeCompare(b.name)));
        };
        fetchMembers();
    }, []);

    const selectedMember = useMemo(() => {
        return allMembers.find(m => m.id === selectedMemberId);
    }, [selectedMemberId, allMembers]);

    const memberIssuances = useMemo(() => {
        if (!selectedMember) return { current: [], history: [] };
        const all = issuances.filter(i => i.memberId === selectedMember.id)
            .map(i => ({ ...i, book: books.find(b => b.id === i.bookId) }))
            .filter(i => i.book) // Ensure book exists
            .sort((a,b) => parseISO(b.issuedDate).getTime() - parseISO(a.issuedDate).getTime());
        
        return {
            current: all.filter(i => !i.returnedDate),
            history: all.filter(i => i.returnedDate)
        };
    }, [selectedMember, issuances, books]);
    
    const availableBooks = useMemo(() => {
        return books.filter(b => b.available > 0);
    }, [books]);

    const overdueDefaulters = useMemo(() => {
        const today = new Date();
        return issuances
            .filter(i => !i.returnedDate && isPast(parseISO(i.dueDate)))
            .map(i => {
                const member = allMembers.find(m => m.id === i.memberId);
                const book = books.find(b => b.id === i.bookId);
                if (!member || !book) return null;
                return {
                    issuanceId: i.id,
                    memberName: member.name,
                    bookTitle: book.title,
                    dueDate: i.dueDate,
                    daysOverdue: differenceInDays(today, parseISO(i.dueDate)),
                };
            })
            .filter(Boolean)
            .sort((a, b) => (b?.daysOverdue ?? 0) - (a?.daysOverdue ?? 0));
    }, [issuances, allMembers, books]);

    const handleIssueBook = () => {
        if (!selectedBookId || !selectedMemberId) {
            toast({ title: 'Error', description: 'Please select a book to issue.', variant: 'destructive' });
            return;
        }

        const newIssuance: BookIssuance = {
            id: `issue-${Date.now()}`,
            bookId: selectedBookId,
            memberId: selectedMemberId,
            issuedDate: new Date().toISOString(),
            dueDate: addDays(new Date(), 14).toISOString(), // 14-day loan period
        };
        
        setIssuances(prev => [newIssuance, ...prev]);
        setBooks(prev => prev.map(b => b.id === selectedBookId ? { ...b, available: b.available - 1 } : b));
        
        toast({ title: 'Book Issued!', description: `${books.find(b=>b.id === selectedBookId)?.title} has been issued.` });
        setIsIssueModalOpen(false);
        setSelectedBookId(undefined);
    };
    
    const handleReturnBook = (issuanceId: string) => {
        const issuance = issuances.find(i => i.id === issuanceId);
        if (!issuance) return;

        setIssuances(prev => prev.map(i => i.id === issuanceId ? { ...i, returnedDate: new Date().toISOString() } : i));
        setBooks(prev => prev.map(b => b.id === issuance.bookId ? { ...b, available: b.available + 1 } : b));

        toast({ title: 'Book Returned', description: `${books.find(b=>b.id === issuance.bookId)?.title} has been returned.` });
    };

    return (
      <Dialog open={isIssueModalOpen} onOpenChange={setIsIssueModalOpen}>
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Track Member Activity</h1>
                <p className="mt-1 text-muted-foreground">
                    Search for a member to view their borrowing history, or see the list of overdue books.
                </p>
            </div>
            
             <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <CardTitle>Overdue Book Defaulters</CardTitle>
                    </div>
                    <CardDescription>A list of all members who have not returned books by the due date.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto max-h-96">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Member Name</TableHead>
                                    <TableHead>Book Title</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead className="text-right">Overdue By</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {overdueDefaulters.map(defaulter => (
                                    defaulter && (
                                        <TableRow key={defaulter.issuanceId} className="bg-destructive/10">
                                            <TableCell className="font-medium">{defaulter.memberName}</TableCell>
                                            <TableCell>{defaulter.bookTitle}</TableCell>
                                            <TableCell>{format(parseISO(defaulter.dueDate), 'PPP')}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="destructive">{defaulter.daysOverdue} day(s)</Badge>
                                            </TableCell>
                                        </TableRow>
                                    )
                                ))}
                                {overdueDefaulters.length === 0 && <TableRow><TableCell colSpan={4} className="h-24 text-center">No overdue books.</TableCell></TableRow>}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Member-Specific Tracking</CardTitle>
                            <CardDescription>Choose a student or staff member to track their specific activity.</CardDescription>
                        </div>
                        <Select value={selectedMemberId} onValueChange={setSelectedMemberId}>
                            <SelectTrigger className="w-full md:w-[350px]">
                                <SelectValue placeholder="Search by name..." />
                            </SelectTrigger>
                            <SelectContent>
                                {allMembers.map(m => (
                                    <SelectItem key={m.id} value={m.id}>{m.name} ({m.type})</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>

                {selectedMember && (
                    <CardContent className="space-y-6">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                 <div>
                                    <CardTitle>Currently Issued Books</CardTitle>
                                    <CardDescription>Books currently borrowed by {selectedMember.name}.</CardDescription>
                                </div>
                                <DialogTrigger asChild>
                                    <Button>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Issue New Book
                                    </Button>
                                </DialogTrigger>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Book Title</TableHead><TableHead>Due Date</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        {memberIssuances.current.map(i => (
                                            <TableRow key={i.id}>
                                                <TableCell className="font-medium">{i.book?.title}</TableCell>
                                                <TableCell>{format(parseISO(i.dueDate), 'PPP')}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button size="sm" onClick={() => handleReturnBook(i.id)}><Undo2 className="mr-2 h-4 w-4" /> Return</Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {memberIssuances.current.length === 0 && <TableRow><TableCell colSpan={3} className="h-24 text-center">No books currently issued.</TableCell></TableRow>}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader>
                                <CardTitle>Borrowing History</CardTitle>
                                <CardDescription>Previously borrowed books.</CardDescription>
                            </CardHeader>
                            <CardContent className="max-h-96 overflow-y-auto">
                                <Table>
                                    <TableHeader><TableRow><TableHead>Book Title</TableHead><TableHead>Issued On</TableHead><TableHead>Returned On</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        {memberIssuances.history.map(i => (
                                            <TableRow key={i.id}>
                                                <TableCell className="font-medium">{i.book?.title}</TableCell>
                                                <TableCell>{format(parseISO(i.issuedDate), 'PPP')}</TableCell>
                                                <TableCell>{i.returnedDate ? format(parseISO(i.returnedDate), 'PPP') : '-'}</TableCell>
                                            </TableRow>
                                        ))}
                                        {memberIssuances.history.length === 0 && <TableRow><TableCell colSpan={3} className="h-24 text-center">No borrowing history found.</TableCell></TableRow>}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </CardContent>
                )}
            </Card>
        </div>
        <DialogContent>
             <DialogHeader>
                 <DialogTitle>Issue a New Book</DialogTitle>
                 <DialogDescription>
                     Select a book from the available catalog to issue to {selectedMember?.name}. The due date will be set to 14 days from today.
                 </DialogDescription>
             </DialogHeader>
             <div className="py-4 space-y-4">
                <Select value={selectedBookId} onValueChange={setSelectedBookId}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a book..." />
                    </SelectTrigger>
                    <SelectContent>
                        {availableBooks.map(b => (
                            <SelectItem key={b.id} value={b.id}>{b.title} by {b.author}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
             </div>
             <DialogFooter>
                 <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                 <Button onClick={handleIssueBook}>Issue Book</Button>
             </DialogFooter>
        </DialogContent>
      </Dialog>
    );
}

    