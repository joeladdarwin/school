
'use client';

import { getBrochureUrl } from "@/lib/actions";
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
import type { AdmissionStep, KeyDate } from "@/lib/types";

const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Submit Application",
    description: "Complete and submit the online application form with all required documents.",
    icon: Pencil,
  },
  {
    step: 2,
    title: "Entrance Assessment",
    description: "Prospective students will be scheduled for an age-appropriate entrance assessment.",
    icon: FileText,
  },
  {
    step: 3,
    title: "Family Interview",
    description: "A meeting with the admissions team to discuss your child's needs and our school's philosophy.",
    icon: Users,
  },
  {
    step: 4,
    title: "Admission Decision",
    description: "Families will be notified of the admission decision via email within two weeks of the interview.",
    icon: UserCheck,
  },
];

const keyDates: KeyDate[] = [
  { date: "October 1, 2024", event: "Application Period Opens" },
  { date: "January 15, 2025", event: "Application Deadline" },
  { date: "February 2025", event: "Assessments & Interviews" },
  { date: "March 10, 2025", event: "Admission Decisions Released" },
];

function AdmissionsPageContent({ brochureUrl }: { brochureUrl: string | null }) {
  const { t, i18n } = useTranslation();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="container py-12 md:py-24 space-y-16 md:space-y-24">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{isClient ? t('admissions') : 'Admissions'}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {isClient ? t('admissionsPageDescription') : 'Join our vibrant community. Discover the application process, key dates, and what makes our school unique.'}
        </p>
      </section>

      {/* Admissions Process Section */}
      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-12">{isClient ? t('admissionsProcessTitle') : 'Our Admissions Process'}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {admissionSteps.map((step) => (
            <Card key={step.step} className="text-center border-t-4 border-primary pt-4 hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4 relative">
                  <step.icon className="h-8 w-8 text-primary" />
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm ring-4 ring-background">{step.step}</span>
                </div>
                <CardTitle className="font-headline">{isClient ? t(step.title) : step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{isClient ? t(step.description) : step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Dates & Apply Now Section */}
      <section className="grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2">
            <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
                    <CalendarDays className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-2xl">{isClient ? t('keyDatesTitle') : 'Key Dates'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {keyDates.map((item) => (
                        <li key={item.event} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2 last:border-b-0">
                            <p className="font-semibold">{isClient ? t(item.event) : item.event}</p>
                            <p className="text-muted-foreground text-sm flex-shrink-0">{item.date}</p>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-3 bg-card border rounded-lg p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">{isClient ? t('readyToApplyTitle') : 'Ready to Apply?'}</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
                {isClient ? t('readyToApplyText') : 'We look forward to welcoming you to our community. Begin your journey with us today.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
                    <Link href="/admissions/apply">
                        {isClient ? t('applyOnlineButton') : 'Apply Online'} <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
                <Button size="lg" variant="outline" asChild disabled={!brochureUrl}>
                  <Link href={brochureUrl || '#'} target="_blank" download>
                    <Download className="mr-2 h-5 w-5" /> {isClient ? t('downloadBrochureButton') : 'Download Brochure'}
                  </Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}

export default function AdmissionsPage() {
    const [brochureUrl, setBrochureUrl] = useState<string | null>(null);
    useEffect(() => {
        getBrochureUrl().then(setBrochureUrl);
    }, []);
    return <AdmissionsPageContent brochureUrl={brochureUrl} />;
}
