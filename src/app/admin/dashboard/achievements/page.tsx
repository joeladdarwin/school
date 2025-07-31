
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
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

export default function AdminAchievementsPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([]);

    useEffect(() => {
        getAchievements().then(setAchievements);
    }, []);

    // Sort achievements by date, most recent first
    const sortedAchievements = [...achievements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Achievements</h1>
                    <p className="mt-1 text-muted-foreground">
                        Here you can add, edit, or remove achievements.
                    </p>
                </div>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Achievement
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Existing Achievements</CardTitle>
                    <CardDescription>A list of all achievements currently on the website.</CardDescription>
                </CardHeader>
                <CardContent>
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
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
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
                </CardContent>
            </Card>
        </div>
    );
}
