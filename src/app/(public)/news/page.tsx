'use client';

import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getEvents } from "@/lib/actions"; 
import { format, isPast, isToday } from "date-fns";
import { useTranslation } from 'react-i18next';
import type { Event } from "@/lib/types";
import { useState, useEffect } from 'react';
import { Skeleton } from "@/components/ui/skeleton";

function NewsPageContent({ events }: { events: Event[] | null}) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const getTranslated = (event: Event, field: keyof Event) => {
    const translatedField = `${field}_${currentLang}` as keyof Event;
    return event[translatedField] || event[field];
  };

  const pastAndCurrentEvents = events
      ? events
          .filter(event => {
            const eventDate = new Date(event.date);
            return isPast(eventDate) || isToday(eventDate);
          })
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      : [];

  if (!events) {
    return (
      <div className="container py-12 md:py-24">
        <div className="text-center mb-12">
            <Skeleton className="h-12 w-1/2 mx-auto" />
            <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('newsAndEvents')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('newsAndEventsPageDescription')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pastAndCurrentEvents.map((event) => {
            const title = getTranslated(event, 'title') as string;
            const description = getTranslated(event, 'description') as string;
            return (
              <Card key={event.id} className="flex flex-col">
                <CardHeader>
                  <div className="relative aspect-video mb-4">
                    <Image 
                      src={event.image} 
                      alt={title} 
                      data-ai-hint={event.imageHint}
                      fill
                      className="rounded-md object-cover" 
                    />
                  </div>
                  <CardTitle className="font-headline">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription> 
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Badge variant="outline">{format(new Date(event.date), t('dateFormat'))}</Badge>
                </CardFooter>
              </Card>
            )
        })}
         {pastAndCurrentEvents.length === 0 && (
          <div className="md:col-span-2 lg:col-span-3 text-center py-12">
            <p className="text-muted-foreground text-lg">No past or current events found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function NewsPage() {
    const [events, setEvents] = useState<Event[] | null>(null);

    useEffect(() => {
        getEvents().then(setEvents);
    }, []);

    return <NewsPageContent events={events} />;
}
