
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from 'lucide-react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, addDays } from 'date-fns';
import type { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Label } from '@/components/ui/label';

const mockIncomeData = [
    { date: '2024-07-05', description: 'Fee Collection - Class VI', amount: 150000 },
    { date: '2024-07-06', description: 'Fee Collection - Class VII', amount: 175000 },
    { date: '2024-07-10', description: 'Late Fee Collection', amount: 5000 },
    { date: '2024-08-05', description: 'Fee Collection - Class VIII', amount: 160000 },
];

const mockExpenseData = [
    { date: '2024-07-25', description: 'Electricity Bill', category: 'Utilities', amount: 75000 },
    { date: '2024-07-22', description: 'Plumbing repairs', category: 'Maintenance', amount: 15000 },
    { date: '2024-08-01', description: 'Teacher Salaries', category: 'Salaries', amount: 850000 },
];

export default function FinancialReportsPage() {
    const [dateRange, setDateRange] = useState<DateRange | undefined>({
        from: new Date(2024, 6, 1),
        to: new Date(2024, 8, 30),
    });

    const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);

    const reportData = useMemo(() => {
        if (!dateRange?.from || !dateRange.to) return { income: [], expenses: [], totalIncome: 0, totalExpenses: 0 };
        
        const income = mockIncomeData.filter(i => new Date(i.date) >= dateRange.from! && new Date(i.date) <= dateRange.to!);
        const expenses = mockExpenseData.filter(e => new Date(e.date) >= dateRange.from! && new Date(e.date) <= dateRange.to!);

        const totalIncome = income.reduce((acc, curr) => acc + curr.amount, 0);
        const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

        return { income, expenses, totalIncome, totalExpenses };
    }, [dateRange]);
    
    const handleDownloadPdf = () => {
        const doc = new jsPDF();
        
        const fromDate = dateRange?.from ? format(dateRange.from, "PPP") : '';
        const toDate = dateRange?.to ? format(dateRange.to, "PPP") : '';

        doc.setFontSize(18);
        doc.text("Financial Summary Report", 14, 22);
        doc.setFontSize(11);
        doc.text(`Period: ${fromDate} to ${toDate}`, 14, 30);
        doc.setFontSize(12);

        // Summary Table
        autoTable(doc, {
            startY: 40,
            head: [['Description', 'Amount']],
            body: [
                ['Total Income', formatCurrency(reportData.totalIncome)],
                ['Total Expenses', formatCurrency(reportData.totalExpenses)],
                ['Net Profit / Loss', formatCurrency(reportData.totalIncome - reportData.totalExpenses)],
            ],
            theme: 'striped',
            headStyles: { fillColor: [35, 40, 45] },
            foot: [['Net Profit / Loss', formatCurrency(reportData.totalIncome - reportData.totalExpenses)]],
            footStyles: { fontStyle: 'bold', fillColor: [230, 230, 230], textColor: 0 },
        });

        const lastTableY = (doc as any).lastAutoTable.finalY;

        // Income Details
        autoTable(doc, {
            startY: lastTableY + 15,
            head: [['Date', 'Income Source', 'Amount']],
            body: reportData.income.map(i => [format(new Date(i.date), 'yyyy-MM-dd'), i.description, formatCurrency(i.amount)]),
            foot: [['Total Income', '', formatCurrency(reportData.totalIncome)]],
            footStyles: { fontStyle: 'bold' },
            didDrawPage: (data) => {
                doc.setFontSize(14);
                doc.text('Income Details', 14, data.cursor!.y - 10);
            }
        });
        
        const secondTableY = (doc as any).lastAutoTable.finalY;

        // Expense Details
        autoTable(doc, {
            startY: secondTableY + 15,
            head: [['Date', 'Expense Category', 'Description', 'Amount']],
            body: reportData.expenses.map(e => [format(new Date(e.date), 'yyyy-MM-dd'), e.category, e.description, formatCurrency(e.amount)]),
            foot: [['Total Expenses', '', '', formatCurrency(reportData.totalExpenses)]],
            footStyles: { fontStyle: 'bold' },
            didDrawPage: (data) => {
                doc.setFontSize(14);
                doc.text('Expense Details', 14, data.cursor!.y - 10);
            }
        });
        
        doc.save(`financial_report_${format(new Date(), 'yyyy-MM-dd')}.pdf`);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Financial Reports</h1>
                <p className="mt-1 text-muted-foreground">
                    Generate financial summaries for a selected period.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <CardTitle>Report Generator</CardTitle>
                            <CardDescription>Select a date range to generate a summary report.</CardDescription>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="grid gap-1">
                                <Label>Date Range</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            id="date"
                                            variant="outline"
                                            className={cn("w-[300px] justify-start text-left font-normal", !dateRange && "text-muted-foreground")}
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
                            <Button onClick={handleDownloadPdf} className="self-end" disabled={!dateRange?.from || !dateRange?.to}>
                                <Download className="mr-2 h-4 w-4" />
                                Download PDF
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Total Income</CardTitle>
                                <CardDescription>Sum of all fees collected in the period.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-green-600">{formatCurrency(reportData.totalIncome)}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Total Expenses</CardTitle>
                                <CardDescription>Sum of all expenses in the period.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-red-600">{formatCurrency(reportData.totalExpenses)}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Net Profit / Loss</CardTitle>
                                <CardDescription>The difference between income and expenses.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className={cn("text-3xl font-bold", (reportData.totalIncome - reportData.totalExpenses) >= 0 ? 'text-blue-600' : 'text-orange-600')}>
                                    {formatCurrency(reportData.totalIncome - reportData.totalExpenses)}
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
