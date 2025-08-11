
"use client";

import { useState, useMemo } from 'react';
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
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockBooks } from '@/lib/mock-data';
import type { Book } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export default function ManageBooksPage() {
    const [books, setBooks] = useState<Book[]>(mockBooks);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<Book | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const { toast } = useToast();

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

    const handleModalOpenChange = (isOpen: boolean) => {
        setIsModalOpen(isOpen);
        if (!isOpen) {
            resetForm();
        }
    };

    const handleAddClick = () => {
        resetForm();
        setIsModalOpen(true);
    };

    const handleEditClick = (book: Book) => {
        setEditingBook(book);
        setFormData({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            quantity: book.quantity,
        });
        setIsModalOpen(true);
    };

    const handleSaveBook = () => {
        if (!formData.title || !formData.author || !formData.isbn || formData.quantity < 1) {
            toast({ title: "Error", description: "Please fill all fields correctly.", variant: "destructive" });
            return;
        }

        if (editingBook) {
            // Update existing book
            const updatedBook: Book = {
                ...editingBook,
                title: formData.title,
                author: formData.author,
                isbn: formData.isbn,
                quantity: formData.quantity,
                // available is not directly edited, it's calculated
            };
            setBooks(prev => prev.map(b => b.id === updatedBook.id ? updatedBook : b));
            toast({ title: "Book Updated", description: `"${formData.title}" has been updated.` });
        } else {
            // Add new book
            const newBook: Book = {
                id: `book-${Date.now()}`,
                title: formData.title,
                author: formData.author,
                isbn: formData.isbn,
                quantity: formData.quantity,
                available: formData.quantity, // Initially all are available
            };
            setBooks(prev => [newBook, ...prev]);
            toast({ title: "Book Added", description: `"${formData.title}" has been added to the catalog.` });
        }
        handleModalOpenChange(false);
    };

    const handleDeleteBook = (bookId: string) => {
        setBooks(prev => prev.filter(b => b.id !== bookId));
        toast({ title: "Book Deleted", description: "The book has been removed from the catalog.", variant: "destructive" });
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={handleModalOpenChange}>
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
    );
}
