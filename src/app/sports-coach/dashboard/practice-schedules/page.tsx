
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
    DialogFooter,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlusCircle, CalendarIcon, UserPlus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format, isPast, parseISO } from 'date-fns';
import { addPracticeScheduleAction, getClasses, getPracticeSchedules, getStaffDirectory } from '@/lib/actions';
import type { PracticeSchedule, TeacherClass, Student, StaffMember } from '@/lib/types';
import { teamSports } from '@/lib/mock-data';
import { useFormStatus } from 'react-dom';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import type { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type SelectedPlayer = {
    studentId: string;
    studentName: string;
    className: string;
    section: string;
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save Schedule'}</Button>;
}

export default function PracticeSchedulesPage() {
    const [schedules, setSchedules] = useState<PracticeSchedule[]>([]);
    const [isPending, startTransition] = useTransition();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { toast } = useToast();
    
    // Data for forms
    const [allClasses, setAllClasses] = useState<TeacherClass[]>([]);
    const [loggedInCoach, setLoggedInCoach] = useState<StaffMember | null>(null);

    const refreshSchedules = () => {
        startTransition(async () => {
            const data = await getPracticeSchedules();
            setSchedules(data);
        });
    };
    
    useEffect(() => {
        refreshSchedules();
        getClasses().then(setAllClasses);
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

    const [addState, formAction] = useActionState(addPracticeScheduleAction, { message: null, errors: {} });
    
    useEffect(() => {
        if (addState.message) {
            if (addState.errors) {
                toast({ title: "Error", description: addState.message, variant: "destructive" });
            } else {
                toast({ title: "Success", description: addState.message });
                setIsModalOpen(false);
                refreshSchedules();
            }
        }
    }, [addState, toast]);

    const { upcomingSchedules, pastSchedules } = useMemo(() => {
        const today = new Date();
        const upcoming = schedules.filter(s => !isPast(parseISO(s.endDate)))
            .sort((a, b) => parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime());
        const past = schedules.filter(s => isPast(parseISO(s.endDate)))
            .sort((a, b) => parseISO(b.startDate).getTime() - parseISO(a.startDate).getTime());
        return { upcomingSchedules: upcoming, pastSchedules: past };
    }, [schedules]);
    
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Practice Schedules</h1>
                    <p className="mt-1 text-muted-foreground">
                        Plan and track practice sessions for various sports.
                    </p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Practice Schedule
                </Button>
            </div>

            <Tabs defaultValue="upcoming">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
                <TabsContent value="upcoming">
                    <SchedulesTable schedules={upcomingSchedules} />
                </TabsContent>
                <TabsContent value="past">
                    <SchedulesTable schedules={pastSchedules} />
                </TabsContent>
            </Tabs>

            <AddScheduleDialog 
                open={isModalOpen} 
                onOpenChange={setIsModalOpen}
                formAction={formAction}
                coachName={loggedInCoach ? `${loggedInCoach.firstName} ${loggedInCoach.lastName}`: ''}
                allClasses={allClasses}
            />
        </div>
    );
}

function SchedulesTable({ schedules }: { schedules: PracticeSchedule[] }) {
    return (
        <Card>
            <CardContent className="pt-6">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Game</TableHead>
                                <TableHead>Dates & Time</TableHead>
                                <TableHead>Remarks</TableHead>
                                <TableHead>Players</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schedules.map(schedule => (
                                <TableRow key={schedule.id}>
                                    <TableCell className="font-medium">{schedule.gameName}</TableCell>
                                    <TableCell>{format(parseISO(schedule.startDate), 'PPP')} - {format(parseISO(schedule.endDate), 'PPP')} <br/> <span className="text-muted-foreground text-xs">{schedule.practiceTime}</span></TableCell>
                                    <TableCell className="max-w-xs truncate">{schedule.remarks}</TableCell>
                                    <TableCell>
                                        <Accordion type="single" collapsible className="w-full">
                                            <AccordionItem value="item-1" className="border-none">
                                                <AccordionTrigger className="p-0 hover:no-underline">
                                                    {schedule.players.length} Player(s)
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <ul className="list-disc pl-5 mt-2 text-sm text-muted-foreground">
                                                        {schedule.players.map(p => <li key={p.studentId}>{p.studentName} ({p.className}, {p.section})</li>)}
                                                    </ul>
                                                </AccordionContent>
                                            </AccordionItem>
                                        </Accordion>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {schedules.length === 0 && <TableRow><TableCell colSpan={4} className="h-24 text-center">No schedules found.</TableCell></TableRow>}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}

function AddScheduleDialog({
    open,
    onOpenChange,
    formAction,
    coachName,
    allClasses
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    formAction: (payload: FormData) => void;
    coachName?: string;
    allClasses: TeacherClass[];
}) {
    const [gameName, setGameName] = useState("");
    const [selectedPlayers, setSelectedPlayers] = useState<SelectedPlayer[]>([]);
    
    const [currentClassName, setCurrentClassName] = useState('');
    const [currentSection, setCurrentSection] = useState('');
    const [currentStudentId, setCurrentStudentId] = useState<string>('');

    const isGroupSport = teamSports.includes(gameName);
    
    const availableSections = useMemo(() => {
        if (!currentClassName) return [];
        const sections = allClasses
            .filter(c => c.name === currentClassName && c.section)
            .map(c => c.section!);
        return [...new Set(sections)].sort();
    }, [currentClassName, allClasses]);
    
    const availableStudents = useMemo(() => {
        if (!currentClassName || !currentSection) return [];
        const classInfo = allClasses.find(c => c.name === currentClassName && c.section === currentSection);
        if (!classInfo) return [];
        return classInfo.students.filter(s => !selectedPlayers.some(p => p.studentId === s.id));
    }, [currentClassName, currentSection, allClasses, selectedPlayers]);

    const handleAddPlayer = () => {
        const classInfo = allClasses.find(c => c.name === currentClassName && c.section === currentSection);
        const studentInfo = classInfo?.students.find(s => s.id === currentStudentId);
        if (classInfo && studentInfo) {
            setSelectedPlayers(prev => [...prev, {
                studentId: studentInfo.id,
                studentName: studentInfo.name,
                className: classInfo.name,
                section: classInfo.section || 'N/A'
            }]);
            setCurrentStudentId('');
        }
    };
    
    const handleRemovePlayer = (studentId: string) => {
        setSelectedPlayers(prev => prev.filter(p => p.studentId !== studentId));
    };
    
    useEffect(() => {
        if (!isGroupSport) {
            setSelectedPlayers([]);
        }
    }, [isGroupSport]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Practice Schedule</DialogTitle>
                    <DialogDescription>
                        Fill out the details for the new practice session.
                    </DialogDescription>
                </DialogHeader>
                <form action={formAction}>
                    <input type="hidden" name="addedBy" value={coachName || ''} />
                    <input type="hidden" name="players" value={JSON.stringify(selectedPlayers)} />
                    
                    <div className="py-4 space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="gameName">Game Name</Label>
                            <Input id="gameName" name="gameName" value={gameName} onChange={e => setGameName(e.target.value)} />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="dateRange">Practice Dates</Label>
                                <DateRangePicker name="dateRange" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="practiceTime">Practice Time</Label>
                                <Input id="practiceTime" name="practiceTime" type="time" />
                            </div>
                        </div>
                        
                         <div className="space-y-2">
                            <Label htmlFor="remarks">Remarks</Label>
                            <Textarea id="remarks" name="remarks" placeholder="e.g., Focus on defensive drills" />
                        </div>

                        {isGroupSport && (
                            <div className="space-y-4 pt-4 border-t">
                                <Label className="font-semibold">Add Players</Label>
                                <div className="flex items-end gap-2">
                                    <div className="flex-grow space-y-2">
                                        <Label htmlFor="className" className="text-xs">Class</Label>
                                         <Select value={currentClassName} onValueChange={c => {setCurrentClassName(c); setCurrentSection(''); setCurrentStudentId('');}}>
                                            <SelectTrigger><SelectValue placeholder="Select Class..." /></SelectTrigger>
                                            <SelectContent>{[...new Set(allClasses.map(c => c.name))].sort().map(cName => <SelectItem key={cName} value={cName}>{cName}</SelectItem>)}</SelectContent>
                                        </Select>
                                    </div>
                                     <div className="flex-grow space-y-2">
                                        <Label htmlFor="section" className="text-xs">Section</Label>
                                        <Select value={currentSection} onValueChange={s => {setCurrentSection(s); setCurrentStudentId('');}} disabled={!currentClassName}>
                                            <SelectTrigger><SelectValue placeholder="Select Section..." /></SelectTrigger>
                                            <SelectContent>{availableSections.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="flex items-end gap-2">
                                    <div className="flex-grow space-y-2">
                                        <Label htmlFor="studentId" className="text-xs">Student</Label>
                                        <Select value={currentStudentId} onValueChange={setCurrentStudentId} disabled={!currentSection}>
                                            <SelectTrigger><SelectValue placeholder="Select Student..." /></SelectTrigger>
                                            <SelectContent>{availableStudents.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                                        </Select>
                                    </div>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button type="button" size="icon" variant="outline" onClick={handleAddPlayer} disabled={!currentStudentId}>
                                                    <UserPlus className="h-4 w-4" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent><p>Add Player</p></TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                                {selectedPlayers.length > 0 && (
                                     <div className="space-y-2 rounded-md border p-2 max-h-48 overflow-y-auto">
                                        {selectedPlayers.map(player => (
                                            <div key={player.studentId} className="flex items-center justify-between text-sm">
                                                <span>{player.studentName} ({player.className}, {player.section})</span>
                                                <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleRemovePlayer(player.studentId)}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="outline">Cancel</Button>
                        </DialogClose>
                        <SubmitButton />
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

function DateRangePicker({ name }: { name: string }) {
    const [date, setDate] = useState<DateRange | undefined>();
    return (
        <>
            <input type="hidden" name={`${name}-start`} value={date?.from ? format(date.from, 'yyyy-MM-dd') : ''} />
            <input type="hidden" name={`${name}-end`} value={date?.to ? format(date.to, 'yyyy-MM-dd') : ''} />
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date?.from ? (
                            date.to ? (
                                <>{format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}</>
                            ) : (
                                format(date.from, "LLL dd, y")
                            )
                        ) : (
                            <span>Pick a date range</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={2}
                    />
                </PopoverContent>
            </Popover>
        </>
    );
}

