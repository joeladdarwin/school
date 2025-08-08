
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DollarSign, Wallet, Users, Banknote, Eye, EyeOff } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { Button } from "@/components/ui/button";

const financialData = {
    totalFees: 5000000,
    collectedFees: 4250000,
    outstandingByGrade: [
        { grade: "VI", amount: 50000 },
        { grade: "VII", amount: 75000 },
        { grade: "VIII", amount: 60000 },
        { grade: "IX", amount: 125000 },
        { grade: "X", amount: 150000 },
        { grade: "XI", amount: 180000 },
        { grade: "XII", amount: 110000 },
    ],
    expenses: [
        { name: "Salaries", value: 1500000 },
        { name: "Utilities", value: 250000 },
        { name: "Supplies", value: 175000 },
        { name: "Maintenance", value: 120000 },
        { name: "Other", value: 50000 },
    ]
};

const formatCurrency = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(value);

const chartConfig = {
    amount: { label: "Amount", color: "hsl(var(--primary))" },
    value: { label: "Value", color: "hsl(var(--primary))" },
};

export default function FinancePage() {
    const [isCollectedFeesVisible, setIsCollectedFeesVisible] = useState(false);
    const feeCollectionPercentage = (financialData.collectedFees / financialData.totalFees) * 100;
    const totalOutstanding = financialData.outstandingByGrade.reduce((acc, item) => acc + item.amount, 0);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Financial Overview</h1>
                <p className="mt-1 text-muted-foreground">
                    A high-level overview of the school's financial status.
                </p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Collected Fees</CardTitle>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsCollectedFeesVisible(!isCollectedFeesVisible)}>
                            {isCollectedFeesVisible ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                            <span className="sr-only">Toggle visibility</span>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {isCollectedFeesVisible ? formatCurrency(financialData.collectedFees) : '₹ ••••••••'}
                        </div>
                        <p className="text-xs text-muted-foreground">out of {formatCurrency(financialData.totalFees)} expected</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Outstanding Fees</CardTitle>
                        <Wallet className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(totalOutstanding)}</div>
                        <p className="text-xs text-muted-foreground">across all grades</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Operational Expenses</CardTitle>
                        <Banknote className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(financialData.expenses.reduce((acc, item) => acc + item.value, 0))}</div>
                        <p className="text-xs text-muted-foreground">for this month</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Fee Collection Progress</CardTitle>
                        <CardDescription>
                            A visual representation of collected vs. total expected fees for the current term.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                           <Progress value={feeCollectionPercentage} />
                           <p className="text-center font-bold text-lg">{feeCollectionPercentage.toFixed(2)}% Collected</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Outstanding Fees by Grade</CardTitle>
                         <CardDescription>
                            A breakdown of pending fee amounts for each grade level.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <ChartContainer config={chartConfig} className="h-[200px] w-full">
                            <BarChart data={financialData.outstandingByGrade} layout="vertical" margin={{ left: -10, right: 30 }}>
                                <CartesianGrid horizontal={false} />
                                <YAxis dataKey="grade" type="category" tickLine={false} axisLine={false} tickMargin={8} width={60} />
                                <XAxis dataKey="amount" type="number" hide />
                                <Tooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} hideLabel />} />
                                <Bar dataKey="amount" fill="var(--color-amount)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Monthly Operational Expenses</CardTitle>
                     <CardDescription>
                        A summary of the school's operational expenses for the current month.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <BarChart data={financialData.expenses} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis tickFormatter={(value) => `₹${Number(value) / 100000}L`} />
                            <Tooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} />} />
                            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
