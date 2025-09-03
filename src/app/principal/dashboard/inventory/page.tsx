
'use client';

import { useState, useEffect, useMemo, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getLabInventory, getBooks } from '@/lib/actions';
import type { InventoryItem, Book } from '@/lib/types';
import { Beaker, Book as BookIcon, Dumbbell, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { format, parseISO } from 'date-fns';

type Department = {
    name: string;
    icon: React.ElementType;
    inventory: (InventoryItem | Book)[];
};

function DepartmentCard({ department, onClick, isSelected }: { department: Department; onClick: () => void; isSelected: boolean }) {
    return (
        <Card 
            className={cn(
                "cursor-pointer hover:shadow-lg transition-shadow",
                isSelected && "ring-2 ring-primary"
            )}
            onClick={onClick}
        >
            <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                    <department.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle>{department.name}</CardTitle>
                    <CardDescription>{department.inventory.length} items</CardDescription>
                </div>
            </CardHeader>
        </Card>
    );
}

function InventoryTable({ items }: { items: (InventoryItem | Book)[] }) {
    if (items.length === 0) {
        return <p className="text-center text-muted-foreground py-8">No inventory items found for this department.</p>;
    }

    const isBookList = 'author' in items[0];

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{isBookList ? 'Title' : 'Name'}</TableHead>
                        {isBookList ? <TableHead>Author</TableHead> : <TableHead>Category</TableHead>}
                        {isBookList && <TableHead>ISBN</TableHead>}
                        <TableHead>Total Quantity</TableHead>
                        <TableHead>Available</TableHead>
                        {!isBookList && <TableHead>Status</TableHead>}
                        {!isBookList && <TableHead>Added On</TableHead>}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {items.map(item => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{(item as any).title || (item as InventoryItem).name}</TableCell>
                            <TableCell>{isBookList ? (item as Book).author : (item as InventoryItem).category}</TableCell>
                            {isBookList && <TableCell>{(item as Book).isbn}</TableCell>}
                            <TableCell>{(item as Book).quantity || (item as InventoryItem).quantity}</TableCell>
                            <TableCell>
                                <Badge variant={((item as Book).available ?? (item as InventoryItem).quantity) > 0 ? "secondary" : "destructive"}>
                                    {(item as Book).available ?? (item as InventoryItem).quantity}
                                </Badge>
                            </TableCell>
                            {!isBookList && <TableCell>{(item as InventoryItem).status}</TableCell>}
                            {!isBookList && <TableCell>{(item as InventoryItem).addedOn ? format(parseISO((item as InventoryItem).addedOn), 'PPP') : 'N/A'}</TableCell>}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default function PrincipalInventoryPage() {
    const [labInventory, setLabInventory] = useState<InventoryItem[]>([]);
    const [libraryBooks, setLibraryBooks] = useState<Book[]>([]);
    const [isPending, startTransition] = useTransition();
    const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);

    useEffect(() => {
        startTransition(async () => {
            const [labData, bookData] = await Promise.all([getLabInventory(), getBooks()]);
            setLabInventory(labData);
            setLibraryBooks(bookData);
        });
    }, []);

    const departments = useMemo(() => {
        const labDepts = [...new Set(labInventory.map(item => item.department))];
        
        const allDepts: Department[] = [
            { name: "Library", icon: BookIcon, inventory: libraryBooks },
            ...labDepts.map(dept => ({
                name: `${dept} Lab`,
                icon: dept === 'Sports' ? Dumbbell : Beaker,
                inventory: labInventory.filter(item => item.department === dept),
            }))
        ];

        if(!selectedDepartment && allDepts.length > 0) {
            setSelectedDepartment(allDepts[0].name);
        }

        return allDepts;
    }, [labInventory, libraryBooks, selectedDepartment]);

    const selectedDeptData = useMemo(() => {
        return departments.find(d => d.name === selectedDepartment);
    }, [selectedDepartment, departments]);

    if (isPending && departments.length === 0) {
        return (
            <div className="space-y-8">
                <Skeleton className="h-10 w-1/3" />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
                 <Skeleton className="h-64 w-full" />
            </div>
        );
    }
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Inventory Overview</h1>
                <p className="mt-1 text-muted-foreground">
                    View inventory status for all school departments.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {departments.map(dept => (
                    <DepartmentCard 
                        key={dept.name}
                        department={dept}
                        onClick={() => setSelectedDepartment(dept.name)}
                        isSelected={selectedDepartment === dept.name}
                    />
                ))}
            </div>

            {selectedDeptData && (
                <Card>
                    <CardHeader>
                        <CardTitle>{selectedDeptData.name} Inventory Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <InventoryTable items={selectedDeptData.inventory} />
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
