
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { getAchievements, deleteAchievementAction } from "@/lib/actions";
import type { Achievement } from "@/lib/types";
import { useEffect, useState, useTransition } from "react";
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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AchievementForm } from "@/components/admin/achievement-form";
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

export default function AdminAchievementsPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [achievementToDelete, setAchievementToDelete] = useState<Achievement | null>(null);
    const [isPending, startTransition] = useTransition();

    const fetchAchievements = async () => {
        const data = await getAchievements();
        const sorted = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setAchievements(sorted);
    };

    useEffect(() => {
        fetchAchievements();
    }, []);

    const handleAddClick = () => {
        setEditingAchievement(null);
        setIsModalOpen(true);
    };
    
    const handleEditClick = (achievement: Achievement) => {
        setEditingAchievement(achievement);
        setIsModalOpen(true);
    };
    
    const handleDeleteClick = (achievement: Achievement) => {
        setAchievementToDelete(achievement);
        setIsDeleteAlertOpen(true);
    };
    
    const handleConfirmDelete = () => {
        if (!achievementToDelete) return;
        startTransition(async () => {
            await deleteAchievementAction(achievementToDelete.id);
            await fetchAchievements();
            setIsDeleteAlertOpen(false);
            setAchievementToDelete(null);
        });
    };

    const handleFormSuccess = () => {
        setIsModalOpen(false);
        fetchAchievements();
    };

    return (
        <div className="space-y-8">
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Manage Achievements</h1>
                        <p className="mt-1 text-muted-foreground">
                            Here you can add, edit, or remove student achievements.
                        </p>
                    </div>
                     <Button onClick={handleAddClick} className="w-full md:w-auto">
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
                                    {achievements.map((item) => (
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
                                                        <DropdownMenuItem onClick={() => handleEditClick(item)}>
                                                            <Edit className="mr-2 h-4 w-4" /> Edit
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleDeleteClick(item)} className="text-destructive">
                                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                    {achievements.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center h-24">No achievements found.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                           </Table>
                       </div>
                    </CardContent>
                </Card>

                 <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{editingAchievement ? 'Edit Achievement' : 'Add New Achievement'}</DialogTitle>
                    </DialogHeader>
                    <AchievementForm
                        onFormSuccess={handleFormSuccess}
                        achievementToEdit={editingAchievement}
                    />
                </DialogContent>
            </Dialog>

             <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This action cannot be undone. This will permanently delete the achievement titled
                           <span className="font-semibold"> "{achievementToDelete?.title}"</span>.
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
        </div>
    );
}
