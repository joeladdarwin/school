
'use client';

import { getAdmissionsContent, getBrochureUrl } from "@/lib/actions";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, ArrowRight, CalendarDays, Pencil, FileText, Users, UserCheck } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import Link from "next/link";
import type { AdmissionStep, KeyDate, AdmissionsContent as AdmissionsContentType } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const iconMap = {
    Pencil,
    FileText,
    Users,
    UserCheck,
};

function AdmissionsPageContent({ content, brochureUrl }: { content: AdmissionsContentType | null, brochureUrl: string | null }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const getTranslated = (obj: any, field: string) => {
    if (!obj) return '';
    const translatedField = `${field}_${currentLang}`;
    return obj[translatedField] || obj[field] || '';
  };
  
  if (!content) {
      return (
        <div className="container py-12 md:py-24 space-y-16 md:space-y-24">
            <div className="text-center">
                <Skeleton className="h-12 w-1/2 mx-auto" />
                <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
            </div>
            <section>
                <Skeleton className="h-10 w-1/3 mx-auto mb-12" />
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <Skeleton className="h-60 w-full" />
                    <Skeleton className="h-60 w-full" />
                    <Skeleton className="h-60 w-full" />
                    <Skeleton className="h-60 w-full" />
                </div>
            </section>
             <section className="grid lg:grid-cols-5 gap-12 items-start">
                <div className="lg:col-span-2"><Skeleton className="h-72 w-full" /></div>
                <div className="lg:col-span-3"><Skeleton className="h-72 w-full" /></div>
             </section>
        </div>
      );
  }

  return (
    <div className="container py-12 md:py-24 space-y-16 md:space-y-24">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('admissions')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {getTranslated(content, 'description')}
        </p>
      </section>

      {/* Admissions Process Section */}
      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-12">{getTranslated(content, 'processTitle')}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.admissionSteps.map((step) => {
            const StepIcon = iconMap[step.icon as keyof typeof iconMap] || Pencil;
            return (
                <Card key={step.step} className="text-center border-t-4 border-primary pt-4 hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4 relative">
                    <StepIcon className="h-8 w-8 text-primary" />
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm ring-4 ring-background">{step.step}</span>
                    </div>
                    <CardTitle className="font-headline">{getTranslated(step, 'title')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{getTranslated(step, 'description')}</p>
                </CardContent>
                </Card>
            )
          })}
        </div>
      </section>

      {/* Key Dates & Apply Now Section */}
      <section className="grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2">
            <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
                    <CalendarDays className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-2xl">{getTranslated(content, 'keyDatesTitle')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {content.keyDates.map((item) => (
                        <li key={item.event} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2 last:border-b-0">
                            <p className="font-semibold">{getTranslated(item, 'event')}</p>
                            <p className="text-muted-foreground text-sm flex-shrink-0">{item.date}</p>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-3 bg-card border rounded-lg p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">{getTranslated(content, 'readyToApplyTitle')}</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
                {getTranslated(content, 'readyToApplyDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
                    <Link href="/admissions/apply">
                        {t('applyOnlineButton')} <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <Button size="lg" variant="outline" asChild disabled={!brochureUrl}>
                  <Link href={brochureUrl || '#'} target="_blank" download>
                    <Download className="mr-2 h-5 w-5" /> {t('downloadBrochureButton')}
                  </Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}

export default async function AdmissionsPage() {
    const [brochureUrl, content] = await Promise.all([
        getBrochureUrl(),
        getAdmissionsContent()
    ]);
    return <AdmissionsPageContent content={content} brochureUrl={brochureUrl} />;
}
