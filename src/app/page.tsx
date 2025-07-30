"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { generateWelcomeMessage } from '@/ai/flows/generate-welcome-message';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, BookOpen, Calendar, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';

async function WelcomeMessage() {
  const welcome = await generateWelcomeMessage({
    schoolName: 'St. Lassalle Thoothukudi', // Updated school name
    keyAspects: 'academic excellence, vibrant community, and innovative programs',
    targetAudience: 'prospective students and parents'
  });

  return (
    <p className="mt-4 text-lg text-foreground/80">
      {welcome.welcomeMessage}
    </p>
  );
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  {t('welcomeTitle', { schoolName: 'St. Lassalle Thoothukudi' })} {/* Translated welcome title */}
                </h1>
                <React.Suspense fallback={<p className="mt-4 text-lg text-foreground/80">{t('loadingWelcome')}</p>}>
                  <WelcomeMessage />
                </React.Suspense>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                  <Link href="/about">
                    {t('learnMore')} {/* Translated button text */}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">
                    {t('contactUs')} {/* Translated button text */}
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400.png"
              width="600"
              height="400"
              alt="Hero"
              data-ai-hint="school campus students"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline">{t('keyFeatures')}</Badge> {/* Translated badge text */}
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                {t('discoverSchoolTitle')} {/* Translated title */}
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {t('discoverSchoolText')} {/* Translated text */}
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{t('aboutUs')}</CardTitle> {/* Translated title */}
                <CardDescription>{t('aboutUsCardDescription')}</CardDescription> {/* Translated description */}
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/about">
                    {t('exploreStory')} <ArrowRight className="ml-2 h-4 w-4" /> {/* Translated link text */}
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{t('academics')}</CardTitle> {/* Translated title */}
                <CardDescription>{t('academicsCardDescription')}</CardDescription> {/* Translated description */}
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/academics">
                    {t('viewPrograms')} <ArrowRight className="ml-2 h-4 w-4" /> {/* Translated link text */}
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Calendar className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{t('newsAndEvents')}</CardTitle> {/* Translated title */}
                <CardDescription>{t('newsAndEventsCardDescription')}</CardDescription> {/* Translated description */}
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/news">
                    {t('seeWhatsNew')} <ArrowRight className="ml-2 h-4 w-4" /> {/* Translated link text */}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
