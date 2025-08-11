
"use client";

import { useState, useMemo } from 'react';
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
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Edit, Trash2, BookUp } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockBooks, mockTeacherClasses, mockStaffDirectory, mockBookIssuances } from '@/lib/mock-data';
import type { Book, Student, StaffMember, BookIssuance, TeacherClass } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { addDays } from 'date-fns';

type ClassAndSectionsMap = { [className: string]: TeacherClass[] };

export default function ManageBooksPage() {
    const [books, setBooks] = useState<Book[]>(mockBooks);
    const [issuances, setIssuances] = useState<BookIssuance[]>(mockBookIssuances);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const { toast } = useToast();

    // Lend Book Modal State
    const [isLendModalOpen, setIsLendModalOpen] = useState(false);
    const [lendBookId, setLendBookId] = useState<string | undefined>();
    const [lendToType, setLendToType] = useState<'student' | 'teacher' | ''>('');
    const [lendTeacherId, setLendTeacherId] = useState<string | undefined>();
    const [lendClassId, setLendClassId] = useState<string | undefined>();
    const [lendStudentId, setLendStudentId] = useState<string | undefined>();


    // Form state for new/edit book
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        isbn: '',
        quantity: 1,
    });

    const filteredBooks = useMemo(() => {
        return books.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.isbn.includes(searchTerm)
        ).sort((a, b) => a.title.localeCompare(b.title));
    }, [books, searchTerm]);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value, type } = e.target;
        setFormData(prev => ({ ...prev, [id]: type === 'number' ? Number(value) : value }));
    };

    const resetForm = () => {
        setFormData({ title: '', author: '', isbn: '', quantity: 1 });
        setEditingBook(null);
    };

    const handleEditModalOpenChange = (isOpen: boolean) => {
        setIsEditModalOpen(isOpen);
        if (!isOpen) {
            resetForm();
        }
    };

    const handleAddClick = () => {
        resetForm();
        setIsEditModalOpen(true);
    };

    const handleEditClick = (book: Book) => {
        setEditingBook(book);
        setFormData({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            quantity: book.quantity,
        });
        setIsEditModalOpen(true);
    };

    const handleSaveBook = () => {
        if (!formData.title || !formData.author || !formData.isbn || formData.quantity < 1) {
            toast({ title: "Error", description: "Please fill all fields correctly.", variant: "destructive" });
            return;
        }

        if (editingBook) {
            // Update existing book
            setBooks(prev => prev.map(b => b.id === editingBook.id ? { ...b, ...formData } : b));
            toast({ title: "Book Updated", description: `"${formData.title}" has been updated.` });
        } else {
            // Add new book
            const newBook: Book = {
                id: `book-${Date.now()}`,
                ...formData,
                available: formData.quantity,
            };
            setBooks(prev => [newBook, ...prev]);
            toast({ title: "Book Added", description: `"${formData.title}" has been added to the catalog.` });
        }
        handleEditModalOpenChange(false);
    };

    const handleDeleteBook = (bookId: string) => {
        setBooks(prev => prev.filter(b => b.id !== bookId));
        toast({ title: "Book Deleted", description: "The book has been removed from the catalog.", variant: "destructive" });
    };

    // --- Lend Book Logic ---
    const resetLendForm = () => {
        setLendBookId(undefined);
        setLendToType('');
        setLendTeacherId(undefined);
        setLendClassId(undefined);
        setLendStudentId(undefined);
    };
    
    const handleLendModalOpenChange = (isOpen: boolean) => {
        setIsLendModalOpen(isOpen);
        if(!isOpen) {
            resetLendForm();
        }
    };
    
    const availableBooksForLending = useMemo(() => books.filter(b => b.available > 0), [books]);

    const lendableClasses = useMemo(() => {
        const classNames = new Set(mockTeacherClasses.map(c => c.name.split(',')[0].trim()));
        return Array.from(classNames);
    }, []);
    
    const lendableSections = useMemo(() => {
        if (!lendClassId) return [];
        return mockTeacherClasses.filter(c => c.name.startsWith(lendClassId));
    }, [lendClassId]);

    const lendableStudents = useMemo(() => {
        const selectedClass = mockTeacherClasses.find(c => c.id === lendClassId);
        return selectedClass?.students || [];
    }, [lendClassId]);


    const handleLendSave = () => {
        const memberId = lendToType === 'teacher' ? lendTeacherId : lendStudentId;
        if (!lendBookId || !memberId) {
            toast({ title: "Error", description: "Please select a book and a member.", variant: "destructive" });
            return;
        }
        
        const newIssuance: BookIssuance = {
            id: `issue-${Date.now()}`,
            bookId: lendBookId,
            memberId: memberId,
            issuedDate: new Date().toISOString(),
            dueDate: addDays(new Date(), 14).toISOString(),
        };

        setIssuances(prev => [...prev, newIssuance]);
        setBooks(prev => prev.map(b => b.id === lendBookId ? { ...b, available: b.available - 1 } : b));
        
        toast({ title: "Book Issued!", description: `The book has been successfully issued.` });
        handleLendModalOpenChange(false);
    }

    return (
      <>
        <Dialog open={isEditModalOpen} onOpenChange={handleEditModalOpenChange}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Books</h1>
                    <p className="mt-1 text-muted-foreground">
                        Add, edit, or remove books from the library catalog.
                    </p>
                </div>
                
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <CardTitle>Book Catalog</CardTitle>
                                <CardDescription>A list of all books available in the library.</CardDescription>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <Input 
                                    placeholder="Search by title, author, ISBN..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full sm:w-64"
                                />
                                <Button onClick={handleAddClick} className="w-full sm:w-auto">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Book
                                </Button>
                                <DialogTrigger asChild>
                                    <Button variant="secondary" onClick={() => handleLendModalOpenChange(true)}>
                                        <BookUp className="mr-2 h-4 w-4" /> Lend Book
                                    </Button>
                                </DialogTrigger>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Author</TableHead>
                                        <TableHead>ISBN</TableHead>
                                        <TableHead>Qty</TableHead>
                                        <TableHead>Available</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredBooks.map((book) => (
                                        <TableRow key={book.id}>
                                            <TableCell className="font-medium">{book.title}</TableCell>
                                            <TableCell>{book.author}</TableCell>
                                            <TableCell>{book.isbn}</TableCell>
                                            <TableCell>{book.quantity}</TableCell>
                                            <TableCell>
                                                <Badge variant={book.available > 0 ? "secondary" : "destructive"}>
                                                    {book.available}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right space-x-1">
                                                <Button variant="ghost" size="icon" onClick={() => handleEditClick(book)}>
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteBook(book.id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingBook ? "Edit Book" : "Add New Book"}</DialogTitle>
                    <DialogDescription>
                        {editingBook ? "Update the details for this book." : "Enter the details for the new book."}
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" value={formData.title} onChange={handleFormChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="author">Author</Label>
                        <Input id="author" value={formData.author} onChange={handleFormChange} />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="isbn">ISBN</Label>
                            <Input id="isbn" value={formData.isbn} onChange={handleFormChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input id="quantity" type="number" min="1" value={formData.quantity} onChange={handleFormChange} />
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleSaveBook}>Save Book</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        
        <Dialog open={isLendModalOpen} onOpenChange={handleLendModalOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Lend a Book</DialogTitle>
                    <DialogDescription>Select a book and the member who is borrowing it.</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="lend-book">Book Name</Label>
                        <Select value={lendBookId} onValueChange={setLendBookId}>
                            <SelectTrigger id="lend-book"><SelectValue placeholder="Select a book..." /></SelectTrigger>
                            <SelectContent>
                                {availableBooksForLending.map(book => (
                                    <SelectItem key={book.id} value={book.id}>{book.title} ({book.available} available)</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lend-to-type">Lend To</Label>
                        <Select value={lendToType} onValueChange={(v) => setLendToType(v as 'student' | 'teacher')}>
                            <SelectTrigger id="lend-to-type"><SelectValue placeholder="Select member type..." /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="teacher">Teacher</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    
                    {lendToType === 'teacher' && (
                        <div className="space-y-2">
                            <Label htmlFor="lend-teacher">Teacher Name</Label>
                            <Select value={lendTeacherId} onValueChange={setLendTeacherId}>
                                <SelectTrigger id="lend-teacher"><SelectValue placeholder="Select a teacher..." /></SelectTrigger>
                                <SelectContent>
                                    {mockStaffDirectory.map(teacher => (
                                        <SelectItem key={teacher.id} value={teacher.id}>{teacher.firstName} {teacher.lastName}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {lendToType === 'student' && (
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2 col-span-2">
                                <Label htmlFor="lend-class">Class</Label>
                                <Select value={lendClassId} onValueChange={id => {setLendClassId(id); setLendStudentId(undefined);}}>
                                    <SelectTrigger id="lend-class"><SelectValue placeholder="Select a class..." /></SelectTrigger>
                                    <SelectContent>
                                        {mockTeacherClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2 col-span-2">
                                <Label htmlFor="lend-student">Student</Label>
                                <Select value={lendStudentId} onValueChange={setLendStudentId} disabled={!lendClassId}>
                                    <SelectTrigger id="lend-student"><SelectValue placeholder="Select a student..." /></SelectTrigger>
                                    <SelectContent>
                                        {lendableStudents.map(student => (
                                            <SelectItem key={student.id} value={student.id}>{student.name} (Roll no: {student.rollNumber})</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleLendSave}>Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </>
    );
}
