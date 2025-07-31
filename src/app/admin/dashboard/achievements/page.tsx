
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { getAchievements } from "@/lib/actions";
import type { Achievement } from "@/lib/types";
import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

export default function AdminAchievementsPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([]);

    useEffect(() => {
        getAchievements().then(setAchievements);
    }, []);

    // Sort achievements by date, most recent first
    const sortedAchievements = [...achievements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Achievements</h1>
                    <p className="mt-1 text-muted-foreground">
                        Here you can add, edit, or remove achievements.
                    </p>
                </div>
                 <Button className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Achievement
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Existing Achievements</CardTitle>
                    <CardDescription>A list of all achievements currently on the website.</CardDescription>
                </CardHeader>
                <CardContent>
                   <div className="overflow-x-auto">
                       <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Student(s)</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sortedAchievements.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.title}</TableCell>
                                        <TableCell>{item.studentName}</TableCell>
                                        <TableCell><Badge variant="outline">{item.category}</Badge></TableCell>
                                        <TableCell>{format(new Date(item.date), "PPP")}</TableCell>
                                        <TableCell className="text-right">
                                           <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <Edit className="mr-2 h-4 w-4" /> Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">
                                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {sortedAchievements.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">No achievements found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                       </Table>
                   </div>
                </CardContent>
            </Card>
        </div>
    );
}