
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getEvents } from '@/lib/actions';
import type { Event } from '@/lib/types';
import { useTranslation } from 'react-i18next';
import { format, addMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

function UpcomingEventsContent({ initialEvents }: { initialEvents: Event[] }) {
    const { t, i18n } = useTranslation();
    const today = new Date();
    const sixMonthsFromNow = addMonths(today, 6);
    const currentLang = i18n.language;

    const [events, setEvents] = useState<Event[]>(initialEvents);
    const [date, setDate] = useState<Date | undefined>(today);
    const [currentMonth, setCurrentMonth] = useState(startOfMonth(today));

    const getTranslated = (event: Event, field: keyof Event) => {
        const translatedField = `${field}_${currentLang}` as keyof Event;
        return event[translatedField] || event[field];
    };

    const upcomingEvents = useMemo(() => {
        return events.filter(event => {
            const eventDate = new Date(event.date);
            return isWithinInterval(eventDate, { start: today, end: sixMonthsFromNow });
        });
    }, [events, today, sixMonthsFromNow]);

    const eventsForSelectedDay = useMemo(() => {
        if (!date) return [];
        return upcomingEvents.filter(event => format(new Date(event.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd'));
    }, [date, upcomingEvents]);

    const handleMonthChange = (month: Date) => {
        setCurrentMonth(startOfMonth(month));
    };

    return (
        <div className="container py-12 md:py-24">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('upcomingEventsTitle')}</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    {t('upcomingEventsPageDescription')}
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <Card>
                        <CardContent className="p-0 flex justify-center">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                onMonthChange={handleMonthChange}
                                fromMonth={startOfMonth(today)}
                                toMonth={endOfMonth(sixMonthsFromNow)}
                                initialFocus
                                month={currentMonth}
                                modifiers={{
                                    hasEvent: upcomingEvents.map(e => new Date(e.date))
                                }}
                                modifiersClassNames={{
                                    hasEvent: 'bg-accent/50 text-accent-foreground rounded-full font-bold',
                                }}
                                className="p-4"
                            />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>
                                {date ? format(date, 'MMMM d, yyyy') : t('selectADate')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 h-[400px] overflow-y-auto">
                            {eventsForSelectedDay.length > 0 ? (
                                eventsForSelectedDay.map(event => (
                                    <div key={event.id} className="p-4 bg-muted rounded-lg">
                                        <h3 className="font-semibold">{getTranslated(event, 'title')}</h3>
                                        <p className="text-sm text-muted-foreground">{getTranslated(event, 'description')}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted-foreground">{t('noEventsForThisDay')}</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default async function UpcomingEventsPage() {
    const events = await getEvents();
    return <UpcomingEventsContent initialEvents={events} />;
}
