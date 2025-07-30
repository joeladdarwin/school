
'use client';

import { useState, useMemo } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { events } from '@/lib/mock-data';
import { useTranslation } from 'react-i18next';
import { format, addMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export default function UpcomingEventsPage() {
    const { t } = useTranslation();
    const today = new Date();
    const sixMonthsFromNow = addMonths(today, 6);

    const [date, setDate] = useState<Date | undefined>(today);
    const [currentMonth, setCurrentMonth] = useState(startOfMonth(today));

    const upcomingEvents = useMemo(() => {
        return events.filter(event => {
            const eventDate = new Date(event.date);
            return isWithinInterval(eventDate, { start: today, end: sixMonthsFromNow });
        });
    }, [today, sixMonthsFromNow]);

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

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardContent className="p-0">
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
                                    hasEvent: 'bg-primary/20 rounded-full',
                                }}
                                className="w-full p-4"
                            />
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {date ? format(date, 'MMMM d, yyyy') : t('selectADate')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {eventsForSelectedDay.length > 0 ? (
                                eventsForSelectedDay.map(event => (
                                    <div key={event.id} className="p-4 bg-muted rounded-lg">
                                        <h3 className="font-semibold">{t(event.title)}</h3>
                                        <p className="text-sm text-muted-foreground">{t(event.description)}</p>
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

// Add these to your translation files:
// en.json
// "selectADate": "Select a Date",
// "noEventsForThisDay": "No events scheduled for this day."

// ta.json
// "selectADate": "ஒரு தேதியைத் தேர்ந்தெடுக்கவும்",
// "noEventsForThisDay": "இந்த நாளில் எந்த நிகழ்வுகளும் திட்டமிடப்படவில்லை."
