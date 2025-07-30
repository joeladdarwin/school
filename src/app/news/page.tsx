"use client";

import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getEvents } from "@/lib/actions"; 
import { format } from "date-fns";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from "react";
import type { Event } from "@/lib/types";

export default function NewsPage() {
  const { t } = useTranslation();
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('newsAndEvents')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('newsAndEventsPageDescription')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <div className="relative aspect-video mb-4">
                <Image 
                  src={event.image} 
                  alt={event.title} 
                  data-ai-hint={event.imageHint}
                  fill
                  className="rounded-md object-cover" 
                />
              </div>
              <CardTitle className="font-headline">{t(event.title)}</CardTitle>
              <CardDescription>{t(event.description)}</CardDescription> 
            </CardHeader>
            <CardFooter className="mt-auto">
              <Badge variant="outline">{format(new Date(event.date), t('dateFormat'))}</Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
