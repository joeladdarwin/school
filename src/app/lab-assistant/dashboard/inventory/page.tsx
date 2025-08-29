
"use client";

import { useState, useMemo, useEffect, useActionState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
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
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getLabInventory, addLabInventoryItemAction, updateLabInventoryItemAction, deleteLabInventoryItemAction, getStaffDirectory } from '@/lib/actions';
import type { InventoryItem, StaffMember } from '@/lib/types';
import { useFormStatus } from 'react-dom';
import { format, parseISO } from 'date-fns';

const itemCategories = ['Equipment', 'Chemical', 'Consumable', 'Glassware', 'Other'];
const itemStatuses = ['Available', 'In Use', 'Needs Repair', 'Low Stock', 'Out of Stock'];


function SubmitButton({ isEditing }: { isEditing: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? (isEditing ? 'Saving...' : 'Adding...') : (isEditing ? 'Save Changes' : 'Add Item')}
        </Button>
    )
}

export default function InventoryPage() {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const [labAssistant, setLabAssistant] = useState<StaffMember | null>(null);
    
    // Modal & Dialog state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<InventoryItem | null>(null);

    // Form Action states
    const [addState, addAction] = useActionState(addLabInventoryItemAction, { message: null, errors: {} });
    const [updateState, updateAction] = useActionState(updateLabInventoryItemAction, { message: null, errors: {} });

    const fetchInventory = async (department?: string) => {
        startTransition(async () => {
            let data = await getLabInventory();
            if (department) {
                data = data.filter(item => item.department === department);
            }
            setInventory(data);
        });
    };

    useEffect(() => {
        const getLabAssistantDetails = async () => {
            const loginId = localStorage.getItem('teacherUsername');
            if(loginId) {
                const staff = await getStaffDirectory();
                const assistant = staff.find(s => s.loginId === loginId);
                if (assistant) {
                    setLabAssistant(assistant);
                    fetchInventory(assistant.department);
                } else {
                    fetchInventory();
                }
            } else {
                fetchInventory();
            }
        };
        getLabAssistantDetails();
    }, []);
    
    const handleFormSubmission = (state: { message: string | null, errors: any }) => {
        if (state.message) {
            if (state.errors && Object.keys(state.errors).length > 0) {
                toast({ title: 'Error', description: state.message, variant: 'destructive' });
            } else {
                toast({ title: 'Success!', description: state.message });
                setIsModalOpen(false);
                setEditingItem(null);
                if (labAssistant) fetchInventory(labAssistant.department);
            }
        }
    }
    
    useEffect(() => {if(addState.message) handleFormSubmission(addState)}, [addState]);
    useEffect(() => {if(updateState.message) handleFormSubmission(updateState)}, [updateState]);

    const filteredInventory = useMemo(() => {
        return inventory.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.location.toLowerCase().includes(searchTerm.toLowerCase())
        ).sort((a, b) => new Date(b.addedOn).getTime() - new Date(a.addedOn).getTime());
    }, [inventory, searchTerm]);

    const handleAddClick = () => {
        if(!labAssistant?.department){
            toast({ title: 'Error', description: 'Could not determine your department. Please re-login.', variant: 'destructive' });
            return;
        }
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (item: InventoryItem) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };
    
    const handleDeleteClick = (item: InventoryItem) => {
        setItemToDelete(item);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!itemToDelete) return;
        const result = await deleteLabInventoryItemAction(itemToDelete.id);
        if (result.success) {
            toast({ title: 'Success', description: result.message });
            if (labAssistant) fetchInventory(labAssistant.department);
        } else {
            toast({ title: 'Error', description: result.message, variant: 'destructive' });
        }
        setIsDeleteAlertOpen(false);
        setItemToDelete(null);
    };
    
    const actionToUse = editingItem ? updateAction : addAction;

    return (
      <>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Lab Inventory Management</h1>
                    <p className="mt-1 text-muted-foreground">
                        Track equipment, chemicals, and consumables in the lab.
                    </p>
                </div>
                
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <CardTitle>Inventory List for {labAssistant?.department} Lab</CardTitle>
                                <CardDescription>A complete list of all items in the lab inventory.</CardDescription>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <Input 
                                    placeholder="Search inventory..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full sm:w-64"
                                />
                                <Button onClick={handleAddClick} className="w-full sm:w-auto">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto max-h-[600px]">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Item Name</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Quantity</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Added On</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isPending ? (
                                        <TableRow><TableCell colSpan={7} className="h-24 text-center">Loading inventory...</TableCell></TableRow>
                                    ) : filteredInventory.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium">{item.name}</TableCell>
                                            <TableCell><Badge variant="secondary">{item.category}</Badge></TableCell>
                                            <TableCell>{item.quantity}</TableCell>
                                            <TableCell>{item.location}</TableCell>
                                            <TableCell>{item.status}</TableCell>
                                            <TableCell>{format(parseISO(item.addedOn), 'PPP')}</TableCell>
                                            <TableCell className="text-right space-x-1">
                                                <Button variant="ghost" size="icon" onClick={() => handleEditClick(item)}>
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteClick(item)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {!isPending && filteredInventory.length === 0 && (
                                        <TableRow><TableCell colSpan={7} className="h-24 text-center">No inventory found for this lab.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingItem ? "Edit Item" : "Add New Item"}</DialogTitle>
                    <DialogDescription>
                        {editingItem ? "Update the details for this inventory item." : "Enter the details for the new item."}
                    </DialogDescription>
                </DialogHeader>
                <form action={actionToUse} className="py-4 space-y-4">
                    {editingItem && <input type="hidden" name="id" value={editingItem.id} />}
                    <input type="hidden" name="department" value={labAssistant?.department || ''} />
                    <div className="space-y-2">
                        <Label htmlFor="name">Item Name</Label>
                        <Input id="name" name="name" defaultValue={editingItem?.name} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select name="category" defaultValue={editingItem?.category}>
                                <SelectTrigger><SelectValue placeholder="Select category..." /></SelectTrigger>
                                <SelectContent>
                                    {itemCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input id="quantity" name="quantity" type="number" min="0" defaultValue={editingItem?.quantity} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" name="location" placeholder="e.g. Shelf A-3" defaultValue={editingItem?.location} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select name="status" defaultValue={editingItem?.status}>
                                <SelectTrigger><SelectValue placeholder="Select status..." /></SelectTrigger>
                                <SelectContent>
                                    {itemStatuses.map(stat => <SelectItem key={stat} value={stat}>{stat}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <SubmitButton isEditing={!!editingItem} />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
        <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the item <span className="font-semibold">"{itemToDelete?.name}"</span> from the inventory.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90">
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      </>
    );
}
