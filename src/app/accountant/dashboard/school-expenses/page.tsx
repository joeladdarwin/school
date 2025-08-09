
"use client";

import { useState } from 'react';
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
import { format } from 'date-fns';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';

const initialExpenses = [
    { id: 1, date: '2024-07-25', category: 'Utilities', description: 'Electricity Bill', amount: 75000 },
    { id: 2, date: '2024-07-22', category: 'Maintenance', description: 'Plumbing repairs in Block B', amount: 15000 },
    { id: 3, date: '2024-07-20', category: 'Supplies', description: 'Purchase of lab chemicals', amount: 45000 },
    { id: 4, date: '2024-07-15', category: 'Transportation', description: 'Bus fuel for the month', amount: 80000 },
];
const expenseCategories = ['Utilities', 'Maintenance', 'Supplies', 'Transportation', 'Events', 'Other'];

export default function SchoolExpensesPage() {
    const [expenses, setExpenses] = useState(initialExpenses);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();

    // Form state
    const [formData, setFormData] = useState({
        date: '',
        category: '',
        description: '',
        amount: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSelectChange = (value: string) => {
        setFormData(prev => ({ ...prev, category: value }));
    };

    const handleAddExpense = () => {
        if (!formData.date || !formData.category || !formData.description || !formData.amount) {
            toast({
                title: "Incomplete Form",
                description: "Please fill out all fields.",
                variant: "destructive"
            });
            return;
        }
        
        const newExpense = {
            id: Date.now(),
            date: formData.date,
            category: formData.category,
            description: formData.description,
            amount: Number(formData.amount)
        };
        
        setExpenses(prev => [newExpense, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        
        toast({ title: "Expense Added", description: "The new expense has been recorded." });
        setIsModalOpen(false);
        setFormData({ date: '', category: '', description: '', amount: '' });
    };

    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">School Expenses</h1>
                    <p className="mt-1 text-muted-foreground">
                        Log and track all operational expenses for the school.
                    </p>
                </div>
                
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Expense Log</CardTitle>
                            <CardDescription>A record of all recent school expenses.</CardDescription>
                        </div>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Expense
                            </Button>
                        </DialogTrigger>
                    </CardHeader>
                    <CardContent>
                         <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Description</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {expenses.map((expense) => (
                                        <TableRow key={expense.id}>
                                            <TableCell>{format(new Date(expense.date), 'PPP')}</TableCell>
                                            <TableCell className="font-medium">{expense.category}</TableCell>
                                            <TableCell>{expense.description}</TableCell>
                                            <TableCell className="text-right">{formatCurrency(expense.amount)}</TableCell>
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
                    <DialogTitle>Add New Expense</DialogTitle>
                    <DialogDescription>
                        Record a new expense transaction.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="date">Date of Expense</Label>
                        <Input id="date" type="date" value={formData.date} onChange={handleInputChange} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                         <Select value={formData.category} onValueChange={handleSelectChange}>
                            <SelectTrigger id="category">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {expenseCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="e.g., Annual Sports Day arrangements" value={formData.description} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount (INR)</Label>
                        <Input id="amount" type="number" placeholder="e.g., 50000" value={formData.amount} onChange={handleInputChange} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleAddExpense}>Save Expense</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
