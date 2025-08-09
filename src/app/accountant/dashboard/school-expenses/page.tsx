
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
import { format, parseISO } from 'date-fns';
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
import { PlusCircle, Download, Calendar as CalendarIcon, X } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from '@/components/ui/textarea';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import type { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Progress } from '@/components/ui/progress';


const initialExpenses = [
    { id: 1, date: '2024-07-25', category: 'Utilities', description: 'Electricity Bill', amount: 75000 },
    { id: 2, date: '2024-07-22', category: 'Maintenance', description: 'Plumbing repairs in Block B', amount: 15000 },
    { id: 3, date: '2024-07-20', category: 'Supplies', description: 'Purchase of lab chemicals', amount: 45000 },
    { id: 4, date: '2024-07-15', category: 'Transportation', description: 'Bus fuel for the month', amount: 80000 },
    { id: 5, date: '2024-06-28', category: 'Events', description: 'Annual Sports Day expenses', amount: 120000 },
    { id: 6, date: '2024-06-25', category: 'Utilities', description: 'Internet and Phone Bill', amount: 25000 },
];
const expenseCategories = ['Utilities', 'Maintenance', 'Supplies', 'Transportation', 'Events', 'Salaries', 'Other'];
const categoryBudgets: Record<string, number> = {
    'Utilities': 120000,
    'Maintenance': 50000,
    'Supplies': 100000,
    'Transportation': 100000,
    'Events': 150000,
    'Salaries': 900000,
    'Other': 30000,
};

export default function SchoolExpensesPage() {
    const [expenses, setExpenses] = useState(initialExpenses);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();

    // Filter states
    const [filterCategory, setFilterCategory] = useState<string>("All");
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    const [minAmount, setMinAmount] = useState<string>('');
    const [maxAmount, setMaxAmount] = useState<string>('');

    // Form state
    const [formData, setFormData] = useState({
        date: '',
        category: '',
        description: '',
        amount: ''
    });

    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);

    const filteredExpenses = useMemo(() => {
        return expenses.filter(expense => {
            if (filterCategory !== "All" && expense.category !== filterCategory) return false;
            if (dateRange?.from) {
                const expenseDate = parseISO(expense.date);
                if (expenseDate < dateRange.from) return false;
                if (dateRange.to && expenseDate > dateRange.to) return false;
            }
            const min = parseFloat(minAmount);
            const max = parseFloat(maxAmount);
            if (!isNaN(min) && expense.amount < min) return false;
            if (!isNaN(max) && expense.amount > max) return false;
            return true;
        });
    }, [expenses, filterCategory, dateRange, minAmount, maxAmount]);
    
    const resetFilters = () => {
        setFilterCategory("All");
        setDateRange(undefined);
        setMinAmount('');
        setMaxAmount('');
    };

    const chartData = useMemo(() => {
        const dataByCategory = filteredExpenses.reduce((acc, expense) => {
            if (!acc[expense.category]) {
                acc[expense.category] = 0;
            }
            acc[expense.category] += expense.amount;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(dataByCategory).map(([name, total]) => ({
            name,
            total,
            budget: categoryBudgets[name] || 0,
        })).sort((a,b) => b.total - a.total);
    }, [filteredExpenses]);

    const chartConfig = {
        total: { label: "Spent", color: "hsl(var(--primary))" },
    };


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

    const handleExportCSV = () => {
        const csvHeader = "Date,Category,Description,Amount\n";
        const csvRows = filteredExpenses.map(e => 
            [
                format(new Date(e.date), 'yyyy-MM-dd'),
                `"${e.category}"`,
                `"${e.description.replace(/"/g, '""')}"`,
                e.amount
            ].join(',')
        ).join('\n');

        const csvString = `${csvHeader}${csvRows}`;
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `school-expenses-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
         toast({ title: "Export Successful", description: "The expense log has been downloaded as a CSV file." });
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">School Expenses</h1>
                    <p className="mt-1 text-muted-foreground">
                        Log and track all operational expenses for the school.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Expense Summary</CardTitle>
                            <CardDescription>A visual breakdown of expenses by category for the selected filters.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                                    <CartesianGrid horizontal={false} />
                                    <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={100} />
                                    <XAxis dataKey="total" type="number" hide />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} hideLabel />} />
                                    <Bar dataKey="total" fill="var(--color-total)" radius={4} />
                                </BarChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Budget vs. Actuals</CardTitle>
                            <CardDescription>Track spending against the allocated budget for each category.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                           {chartData.map(item => {
                               const percentage = item.budget > 0 ? (item.total / item.budget) * 100 : 0;
                               return (
                                   <div key={item.name} className="space-y-1">
                                       <div className="flex justify-between text-sm">
                                           <span className="font-medium">{item.name}</span>
                                           <span className="text-muted-foreground">{formatCurrency(item.total)} / {formatCurrency(item.budget)}</span>
                                       </div>
                                       <Progress value={percentage} className={cn(percentage > 100 && "[&>div]:bg-destructive")} />
                                   </div>
                               );
                           })}
                           {chartData.length === 0 && <p className="text-center text-muted-foreground">No data for selected filters.</p>}
                        </CardContent>
                    </Card>
                </div>
                
                <Card>
                    <CardHeader>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                            <div>
                                <CardTitle>Expense Log</CardTitle>
                                <CardDescription>A record of all recent school expenses.</CardDescription>
                            </div>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
                                <DialogTrigger asChild>
                                    <Button className="w-full sm:w-auto">
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add Expense
                                    </Button>
                                </DialogTrigger>
                                <Button variant="outline" onClick={handleExportCSV} className="w-full sm:w-auto">
                                    <Download className="mr-2 h-4 w-4" /> Export as CSV
                                </Button>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-end gap-2 p-4 border rounded-lg bg-muted/50">
                            <div className="grid gap-1 flex-grow min-w-[150px]">
                                <Label htmlFor="category-filter">Category</Label>
                                <Select value={filterCategory} onValueChange={setFilterCategory}>
                                    <SelectTrigger id="category-filter">
                                        <SelectValue placeholder="Filter by category..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="All">All Categories</SelectItem>
                                        {expenseCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-1 flex-grow min-w-[150px]">
                                <Label>Date Range</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            id="date"
                                            variant="outline"
                                            className={cn("justify-start text-left font-normal", !dateRange && "text-muted-foreground")}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {dateRange?.from ? (
                                                dateRange.to ? (
                                                    <>{format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}</>
                                                ) : (
                                                    format(dateRange.from, "LLL dd, y")
                                                )
                                            ) : (
                                                <span>Pick a date range</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            initialFocus
                                            mode="range"
                                            defaultMonth={dateRange?.from}
                                            selected={dateRange}
                                            onSelect={setDateRange}
                                            numberOfMonths={2}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <div className="grid gap-1 flex-grow min-w-[120px]">
                                <Label htmlFor="min-amount">Min Amount</Label>
                                <Input id="min-amount" type="number" placeholder="₹ Min" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} />
                            </div>
                            <div className="grid gap-1 flex-grow min-w-[120px]">
                                <Label htmlFor="max-amount">Max Amount</Label>
                                <Input id="max-amount" type="number" placeholder="₹ Max" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} />
                            </div>
                            <Button variant="ghost" onClick={resetFilters}>
                                <X className="mr-2 h-4 w-4" />
                                Reset
                            </Button>
                        </div>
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
                                    {filteredExpenses.map((expense) => (
                                        <TableRow key={expense.id}>
                                            <TableCell>{format(parseISO(expense.date), 'PPP')}</TableCell>
                                            <TableCell className="font-medium">{expense.category}</TableCell>
                                            <TableCell>{expense.description}</TableCell>
                                            <TableCell className="text-right">{formatCurrency(expense.amount)}</TableCell>
                                        </TableRow>
                                    ))}
                                    {filteredExpenses.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
                                                No expenses found for the selected filters.
                                            </TableCell>
                                        </TableRow>
                                    )}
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
                         <Select onValueChange={handleSelectChange} value={formData.category}>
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
