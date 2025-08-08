
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Calendar, dayjsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import dayjs from 'dayjs';
import { getEvents } from '@/lib/actions';
import type { Event } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

dayjs.locale('en');
const localizer = dayjsLocalizer(dayjs);

export default function EventsCalendarPage() {
    const [events, setEvents] = useState<Event[]>([]);

    const fetchEvents = useCallback(async () => {
        const eventsData = await getEvents();
        setEvents(eventsData);
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    const calendarEvents = useMemo(() => {
        return events.map(event => ({
            title: event.title,
            start: dayjs(event.date).toDate(),
            end: dayjs(event.date).toDate(),
            allDay: true,
            resource: event,
        }));
    }, [events]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">School Events Calendar</h1>
                <p className="mt-1 text-muted-foreground">
                    A comprehensive calendar view of all school events.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Events Calendar</CardTitle>
                    <CardDescription>View all academic, cultural, and sports events in one place.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[70vh] text-sm">
                        <Calendar
                            localizer={localizer}
                            events={calendarEvents}
                            startAccessor="start"
                            endAccessor="end"
                            style={{ height: '100%' }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
