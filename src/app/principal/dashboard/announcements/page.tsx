
"use client";

import { useState, useEffect, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { getAnnouncements, deleteAnnouncementAction } from '@/lib/actions';
import type { Announcement } from '@/lib/types';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AnnouncementForm } from '@/components/shared/announcement-form';
import { format, parseISO, isPast } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { cn } from '@/lib/utils';

export default function PrincipalAnnouncementsPage() {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [isPending, startTransition] = useTransition();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [announcementToDelete, setAnnouncementToDelete] = useState<Announcement | null>(null);
    const { toast } = useToast();

    const fetchAnnouncementsData = () => {
        startTransition(async () => {
            // Get all announcements, including expired ones for the admin view
            const data = await getAnnouncements(true); 
            setAnnouncements(data);
        });
    };

    useEffect(() => {
        fetchAnnouncementsData();
    }, []);

    const handleFormSuccess = () => {
        setIsModalOpen(false);
        fetchAnnouncementsData();
    };

    const handleAddClick = () => {
        setEditingAnnouncement(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (announcement: Announcement) => {
        setEditingAnnouncement(announcement);
        setIsModalOpen(true);
    };
    
    const handleDeleteClick = (announcement: Announcement) => {
        setAnnouncementToDelete(announcement);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!announcementToDelete) return;
        startTransition(async () => {
            const result = await deleteAnnouncementAction(announcementToDelete.id);
            if(result.success) {
                toast({ title: "Success", description: result.message });
                fetchAnnouncementsData();
            } else {
                toast({ title: "Error", description: result.message, variant: "destructive" });
            }
            setIsDeleteAlertOpen(false);
        });
    };
    

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">School-Wide Announcements</h1>
                        <p className="mt-1 text-muted-foreground">
                           Create, edit, and manage announcements for the school.
                        </p>
                    </div>
                    <Button onClick={handleAddClick}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Announcement
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Announcement History</CardTitle>
                        <CardDescription>
                            A log of all announcements you have created.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Audience</TableHead>
                                        <TableHead>Expires On</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isPending ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="h-24 text-center">Loading announcements...</TableCell>
                                        </TableRow>
                                    ) : announcements.length > 0 ? (
                                        announcements.map(ann => {
                                            const isExpired = ann.expiresAt ? isPast(parseISO(ann.expiresAt)) : false;
                                            return (
                                                <TableRow key={ann.id}>
                                                    <TableCell className="font-medium">{ann.title}</TableCell>
                                                    <TableCell><Badge variant="secondary">{ann.target}</Badge></TableCell>
                                                    <TableCell>
                                                        {ann.expiresAt ? format(parseISO(ann.expiresAt), 'PPP p') : 'Never'}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge variant={isExpired ? 'outline' : 'default'} className={cn(isExpired && 'text-muted-foreground')}>
                                                            {isExpired ? 'Expired' : 'Active'}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(ann)}>
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteClick(ann)}>
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={5} className="h-24 text-center">No announcements found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingAnnouncement ? 'Edit Announcement' : 'Create New Announcement'}</DialogTitle>
                    </DialogHeader>
                    <AnnouncementForm
                        onFormSuccess={handleFormSuccess}
                        announcementToEdit={editingAnnouncement}
                    />
                </DialogContent>
            </Dialog>

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This action cannot be undone. This will permanently delete the announcement: 
                           <span className="font-semibold"> "{announcementToDelete?.title}"</span>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90" disabled={isPending}>
                           {isPending ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
