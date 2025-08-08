
"use client";

import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { mockTeacherClasses } from "@/lib/mock-data";
import type { TeacherClass } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

export default function ManageClassPage() {
    const [classes, setClasses] = useState<TeacherClass[]>(mockTeacherClasses);

    const groupedClasses = useMemo(() => {
        const groups: { [key: string]: { name: string; sections: { id: string; name: string; subject: string }[] } } = {};

        classes.forEach(cls => {
            const parts = cls.name.split(', ');
            const standard = parts[0]; // e.g., "Std 10"
            const sectionName = parts.length > 1 ? parts[1] : 'No Section'; // e.g., "A Section"

            if (!groups[standard]) {
                groups[standard] = { name: standard, sections: [] };
            }
            // Sort sections alphabetically
            groups[standard].sections.push({ id: cls.id, name: sectionName, subject: cls.subject });
            groups[standard].sections.sort((a, b) => a.name.localeCompare(b.name));
        });

        return Object.values(groups).sort((a,b) => a.name.localeCompare(b.name));
    }, [classes]);


    return (
        <div className="space-y-8">
             <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Classes</h1>
                    <p className="mt-1 text-muted-foreground">
                        Create new classes, manage sections, and assign teachers.
                    </p>
                </div>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Class
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Existing Classes & Sections</CardTitle>
                    <CardDescription>
                        A list of all standards and their sections currently in the school.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {groupedClasses.length > 0 ? (
                        <Accordion type="multiple" className="w-full space-y-4">
                            {groupedClasses.map((group) => (
                                <AccordionItem key={group.name} value={group.name} className="border rounded-lg">
                                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                                        {group.name}
                                    </AccordionTrigger>
                                    <AccordionContent className="p-6 pt-0">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Section</TableHead>
                                                    <TableHead>Subject Assigned</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {group.sections.map(section => (
                                                    <TableRow key={section.id}>
                                                        <TableCell className="font-medium">{section.name}</TableCell>
                                                        <TableCell>{section.subject}</TableCell>
                                                        <TableCell className="text-right">
                                                            <Button variant="ghost" size="sm">Manage</Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>No classes have been created yet.</p>
                            <p className="text-sm">Click "Add New Class" to get started.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
