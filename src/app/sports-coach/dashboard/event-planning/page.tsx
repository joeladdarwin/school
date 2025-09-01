
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useActionState, useEffect, useMemo, useState, useTransition } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { addEventAction, getEvents, getStaffDirectory } from "@/lib/actions";
import type { Event, StaffMember } from "@/lib/types";
import { useFormStatus } from "react-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format, parseISO } from "date-fns";

function SubmitButton() {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save Event'}</Button>;
}

export default function EventPlanningPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [events, setEvents] = useState<Event[]>([]);
    const [isPending, startTransition] = useTransition();
    const [loggedInCoach, setLoggedInCoach] = useState<StaffMember | null>(null);
    const { toast } = useToast();

    // State for the list of sports in the form
    const [sports, setSports] = useState<string[]>([]);
    const [currentSport, setCurrentSport] = useState("");

    const [addEventState, formAction] = useActionState(addEventAction, { message: null, errors: {} });

    const refreshEvents = () => {
        startTransition(async () => {
            const allEvents = await getEvents();
            setEvents(allEvents.filter(e => e.eventType === 'Sports'));
        });
    };

    useEffect(() => {
        refreshEvents();
        const getCoach = async () => {
            const username = localStorage.getItem('teacherUsername');
            if (username) {
                const staff = await getStaffDirectory();
                const coach = staff.find(s => s.loginId === username);
                setLoggedInCoach(coach || null);
            }
        };
        getCoach();
    }, []);

    useEffect(() => {
        if (addEventState.message) {
            if (addEventState.errors && Object.keys(addEventState.errors).length > 0) {
                toast({ title: "Error", description: addEventState.message, variant: "destructive" });
            } else {
                toast({ title: "Success", description: addEventState.message });
                setIsModalOpen(false);
                setSports([]);
                refreshEvents();
            }
        }
    }, [addEventState, toast]);
    
    const handleAddSport = () => {
        if (currentSport && !sports.includes(currentSport)) {
            setSports([...sports, currentSport]);
            setCurrentSport("");
        }
    };
    
    const handleRemoveSport = (sportToRemove: string) => {
        setSports(sports.filter(sport => sport !== sportToRemove));
    };

    const coachName = useMemo(() => {
        return loggedInCoach ? `${loggedInCoach.firstName} ${loggedInCoach.lastName}`: ''
    }, [loggedInCoach]);

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <div className="space-y-8">
                 <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-headline">Sports Event Planning</h1>
                        <p className="mt-1 text-muted-foreground">
                            Create and manage all school sports events.
                        </p>
                    </div>
                     <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Sports Event
                        </Button>
                    </DialogTrigger>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Event History</CardTitle>
                        <CardDescription>A list of all past and upcoming sports events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Event Name</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Sports Included</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isPending ? (
                                        <TableRow><TableCell colSpan={3} className="h-24 text-center">Loading events...</TableCell></TableRow>
                                    ) : events.length > 0 ? (
                                        events.map(event => (
                                            <TableRow key={event.id}>
                                                <TableCell className="font-medium">{event.title}</TableCell>
                                                <TableCell>{format(parseISO(event.date), 'PPP')}</TableCell>
                                                <TableCell>{event.sportsList?.join(', ') || 'N/A'}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow><TableCell colSpan={3} className="h-24 text-center">No sports events found.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                       </div>
                    </CardContent>
                </Card>
            </div>
            
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Sports Event</DialogTitle>
                    <DialogDescription>
                        Fill in the details for the new sports event.
                    </DialogDescription>
                </DialogHeader>
                <form action={formAction} className="space-y-4 py-4">
                    <input type="hidden" name="eventType" value="Sports" />
                    <input type="hidden" name="addedBy" value={coachName} />
                    <input type="hidden" name="sportsList" value={JSON.stringify(sports)} />
                    <input type="hidden" name="description" value={`A sports event featuring: ${sports.join(', ')}`} />
                    
                    <div className="space-y-2">
                        <Label htmlFor="title">Event Name</Label>
                        <Input id="title" name="title" placeholder="e.g., Annual Sports Meet" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="date">Event Date</Label>
                        <Input id="date" name="date" type="date" />
                    </div>
                    
                    <div className="space-y-2">
                        <Label>Sports Included</Label>
                        <div className="flex gap-2">
                            <Input 
                                value={currentSport} 
                                onChange={e => setCurrentSport(e.target.value)} 
                                placeholder="e.g., 100m Sprint"
                            />
                            <Button type="button" variant="outline" onClick={handleAddSport}>Add</Button>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {sports.map(sport => (
                                <Badge key={sport} variant="secondary" className="flex items-center gap-1">
                                    {sport}
                                    <button type="button" onClick={() => handleRemoveSport(sport)} className="ml-1 rounded-full hover:bg-destructive/20 p-0.5">
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>
                    
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
