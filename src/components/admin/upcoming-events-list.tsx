
'use client';

import { useState, useEffect, useTransition, useMemo, useCallback } from 'react';
import { getEvents } from '@/lib/actions';
import type { Event } from '@/lib/types';
import { format, isFuture, parseISO } from 'date-fns';
import Image from 'next/image';
import { Card } from '@/components/ui/card';

interface GroupedEvents {
    [key: string]: Event[];
}

export function UpcomingEventsList({ refreshKey }: { refreshKey: number }) {
    const [events, setEvents] = useState<Event[]>([]);
    const [isPending, startTransition] = useTransition();

    const fetchAndSetEvents = useCallback(() => {
        startTransition(async () => {
            const allEvents = await getEvents();
            const upcoming = allEvents
                .filter(event => isFuture(parseISO(event.date)))
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            setEvents(upcoming);
        });
    }, []);

    useEffect(() => {
        fetchAndSetEvents();
    }, [refreshKey, fetchAndSetEvents]);

    const groupedEvents = useMemo(() => {
        return events.reduce((acc: GroupedEvents, event) => {
            const month = format(parseISO(event.date), 'MMMM yyyy');
            if (!acc[month]) {
                acc[month] = [];
            }
            acc[month].push(event);
            return acc;
        }, {});
    }, [events]);

    const sortedMonths = useMemo(() => {
        return Object.keys(groupedEvents).sort((a, b) => {
            return new Date(groupedEvents[a][0].date).getTime() - new Date(groupedEvents[b][0].date).getTime();
        });
    }, [groupedEvents]);


    if (isPending) {
        return <p className="text-center text-muted-foreground py-8">Loading events...</p>;
    }

    if (events.length === 0) {
        return <p className="text-center text-muted-foreground py-8">No upcoming events found.</p>;
    }

    return (
        <div className="space-y-8 max-h-[600px] overflow-y-auto -mr-4 pr-4">
            {sortedMonths.map(month => (
                <div key={month}>
                    <h2 className="text-xl font-bold font-headline mb-4 sticky top-0 bg-background py-2">{month}</h2>
                    <div className="space-y-4">
                        {groupedEvents[month].map(event => (
                            <Card key={event.id} className="p-4 flex flex-col sm:flex-row gap-4">
                               <div className="relative w-full sm:w-24 h-48 sm:h-24 flex-shrink-0">
                                   <Image src={event.image} alt={event.title} fill className="rounded-md object-cover" data-ai-hint="school event"/>
                               </div>
                               <div className="flex-grow">
                                    <h3 className="font-semibold">{event.title}</h3>
                                    <p className="text-sm text-muted-foreground font-medium">{format(parseISO(event.date), "EEEE, MMMM d")}</p>
                                    <p className="text-sm mt-1 line-clamp-2">{event.description}</p>
                               </div>
                            </Card>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
