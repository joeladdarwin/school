
'use client';

import { useState, useEffect, useTransition } from 'react';
import { getEvents, deleteEventAction } from '@/lib/actions';
import type { Event } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Trash2, Edit } from 'lucide-react';
import { format, isFuture, parseISO } from 'date-fns';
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
import Image from 'next/image';

export function UpcomingEventsList({ onEdit, onRefresh }: { onEdit: (event: Event) => void, onRefresh: () => void }) {
    const [events, setEvents] = useState<Event[]>([]);
    const [isPending, startTransition] = useTransition();
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

    useEffect(() => {
        const fetchAndSetEvents = async () => {
            const allEvents = await getEvents();
            const upcoming = allEvents
                .filter(event => isFuture(parseISO(event.date)))
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            setEvents(upcoming);
        };
        
        const interval = setInterval(fetchAndSetEvents, 5000); 
        fetchAndSetEvents();

        return () => clearInterval(interval);
    }, [onRefresh]);

    const openDeleteAlert = (event: Event) => {
        setEventToDelete(event);
        setIsDeleteAlertOpen(true);
    };

    const handleConfirmDelete = () => {
        if (!eventToDelete) return;
        
        startTransition(async () => {
            await deleteEventAction(eventToDelete.id);
            onRefresh();
            setIsDeleteAlertOpen(false);
            setEventToDelete(null);
        });
    };

    return (
        <div className="space-y-4 max-h-[600px] overflow-y-auto -mr-4 pr-4">
            {events.map(event => (
                <div key={event.id} className="border p-4 rounded-lg flex flex-col sm:flex-row gap-4">
                   <div className="relative w-full sm:w-24 h-48 sm:h-24 flex-shrink-0">
                       <Image src={event.image} alt={event.title} fill className="rounded-md object-cover" data-ai-hint="school event"/>
                   </div>
                   <div className="flex-grow">
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-sm text-muted-foreground">{format(new Date(event.date), "PPP")}</p>
                        <p className="text-sm mt-1 line-clamp-2">{event.description}</p>
                   </div>
                   <div className="flex flex-row sm:flex-col gap-2 self-end sm:self-start">
                        <Button variant="ghost" size="icon" onClick={() => onEdit(event)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => openDeleteAlert(event)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                   </div>
                </div>
            ))}
            {events.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No upcoming events found.</p>
            )}

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                           This action cannot be undone. This will permanently delete the event
                           <span className="font-semibold"> "{eventToDelete?.title}"</span>.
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
