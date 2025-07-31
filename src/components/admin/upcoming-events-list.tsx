
'use client';

import { useState, useEffect, useTransition } from 'react';
import { getEvents } from '@/lib/actions';
import type { Event } from '@/lib/types';
import { format, isFuture } from 'date-fns';
import Image from 'next/image';

export function UpcomingEventsList() {
    const [events, setEvents] = useState<Event[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        const fetchAndSetEvents = async () => {
            startTransition(async () => {
                const allEvents = await getEvents();
                const upcoming = allEvents
                    .filter(event => isFuture(new Date(event.date)))
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
                setEvents(upcoming);
            });
        };
        
        fetchAndSetEvents();
    }, []);

    return (
        <div className="space-y-4 max-h-[600px] overflow-y-auto -mr-4 pr-4">
            {isPending ? (
                 <p className="text-center text-muted-foreground py-8">Loading events...</p>
            ) : events.length > 0 ? (
                events.map(event => (
                    <div key={event.id} className="border p-4 rounded-lg flex flex-col sm:flex-row gap-4">
                       <div className="relative w-full sm:w-24 h-48 sm:h-24 flex-shrink-0">
                           <Image src={event.image} alt={event.title} fill className="rounded-md object-cover" data-ai-hint="school event"/>
                       </div>
                       <div className="flex-grow">
                            <h3 className="font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">{format(new Date(event.date), "PPP")}</p>
                            <p className="text-sm mt-1 line-clamp-2">{event.description}</p>
                       </div>
                    </div>
                ))
            ) : (
                <p className="text-center text-muted-foreground py-8">No upcoming events found.</p>
            )}
        </div>
    );
}
