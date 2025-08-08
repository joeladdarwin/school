
"use client";

import { useActionState, useState, useTransition, useEffect } from "react";
import { addResourceAction, getResources, deleteResourceAction } from "@/lib/actions";
import type { Resource } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export function ResourceManagementClient({ initialResources }: { initialResources: Resource[] }) {
    const [resources, setResources] = useState<Resource[]>(initialResources);
    const [addResourceState, addResourceFormAction] = useActionState(addResourceAction, { message: "", errors: {} });
    const [isPending, startTransition] = useTransition();
    const [deletingResource, setDeletingResource] = useState<Resource | null>(null);
    const { toast } = useToast();

    const fetchResources = async () => {
        const data = await getResources();
        setResources(data);
    };

    useEffect(() => {
        if (addResourceState.message) {
            if (!addResourceState.errors) {
                toast({ title: "Success", description: addResourceState.message });
                fetchResources();
            } else {
                toast({ title: "Error", description: addResourceState.message, variant: "destructive" });
            }
        }
    }, [addResourceState, toast]);

    const handleDelete = (resource: Resource) => {
        setDeletingResource(resource);
    };

    const handleConfirmDelete = () => {
        if (!deletingResource) return;
        startTransition(async () => {
            const result = await deleteResourceAction(deletingResource.id);
            if (result.success) {
                toast({ title: "Success", description: result.message });
                fetchResources();
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
            setDeletingResource(null);
        });
    };

    return (
        <div className="grid md:grid-cols-3 gap-8 items-start">
            <Card className="md:col-span-1">
                <CardHeader>
                    <CardTitle>Add New Resource</CardTitle>
                    <CardDescription>Enter the name of the new resource.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={addResourceFormAction} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Resource Name</Label>
                            <Input id="name" name="name" placeholder="e.g., Computer Lab 2" />
                            {addResourceState?.errors?.name && <p className="text-sm text-destructive mt-1">{addResourceState.errors.name.join(", ")}</p>}
                        </div>
                        <Button type="submit" disabled={isPending}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Resource
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle>Existing Resources</CardTitle>
                    <CardDescription>A list of all shared resources available for booking.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Resource Name</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {resources.map((resource) => (
                                    <TableRow key={resource.id}>
                                        <TableCell className="font-medium">{resource.name}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(resource)} disabled={isPending}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {resources.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={2} className="h-24 text-center">No resources found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={!!deletingResource} onOpenChange={(open) => !open && setDeletingResource(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the resource
                            <span className="font-semibold"> "{deletingResource?.name}"</span>. All associated bookings will also be removed.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                            {isPending ? "Deleting..." : "Delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
