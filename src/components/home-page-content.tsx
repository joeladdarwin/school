
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, BookOpen, Calendar, Users, Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import type { Announcement } from '@/lib/types';
import { getSchoolName } from '@/lib/actions';

export function HomePageContent({ welcomeMessage, bannerImages, announcements }: { welcomeMessage: any, bannerImages: string[], announcements: Announcement[] }) {
  const { t, i18n } = useTranslation();
  const [isClient, setIsClient] = useState(false);
  const [currentWelcomeMessage, setCurrentWelcomeMessage] = useState('');
  const [schoolName, setSchoolName] = useState('St. Lassalle Thoothukudi'); // Fallback

  useEffect(() => {
    setIsClient(true);
    getSchoolName().then(setSchoolName); 
  }, []);

  useEffect(() => {
    if(isClient) {
        const lang = i18n.language;
        const messageKey = `message_${lang}`;
        // Fallback to the default message if the translated one is empty or doesn't exist
        setCurrentWelcomeMessage(welcomeMessage[messageKey] || welcomeMessage.message);
    }
  }, [isClient, i18n.language, welcomeMessage]);


  const defaultCarouselItems = [
    {
      src: "https://placehold.co/1200x600.png",
      alt: "Students learning in a classroom",
      "data-ai-hint": "classroom students"
    },
    {
      src: "https://placehold.co/1200x600.png",
      alt: "School library with students",
      "data-ai-hint": "school library"
    },
    {
      src: "https://placehold.co/1200x600.png",
      alt: "Students participating in a science fair",
      "data-ai-hint": "science fair"
    }
  ];

  const allBannerImages = [
    ...bannerImages.map(img => ({ src: img, alt: "Uploaded school banner", "data-ai-hint": "school building" })), 
    ...defaultCarouselItems
  ];


  return (
    <div className="flex flex-col">
      <section className="w-full relative animate-fade-in-down">
        <Carousel 
            opts={{ loop: true }} 
            plugins={[Autoplay({ delay: 5000 })]}
            className="w-full"
        >
          <CarouselContent>
            {allBannerImages.map((item, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
                  <Image
                    src={item.src}
                    fill
                    alt={item.alt}
                    data-ai-hint={item['data-ai-hint']}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        </Carousel>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-background animate-fade-in-up">
          <div className="container px-4 md:px-6 text-center">
              <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-4">
                      <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                      {isClient ? t('welcomeTitle', { schoolName }) : `Welcome to ${schoolName}`}
                      </h1>
                      <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
                      {currentWelcomeMessage || 'Loading...'}
                      </p>
                      <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
                          <Button asChild size="lg">
                          <Link href="/admissions">
                              {isClient ? t('applyOnlineButton') : 'Apply Online'}
                              <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                          </Button>
                          <Button asChild size="lg" variant="secondary">
                          <Link href="/about">
                              {isClient ? t('learnMore') : 'Learn More'}
                          </Link>
                          </Button>
                      </div>
                  </div>
              </div>
          </div>
      </section>
      
      {announcements && announcements.length > 0 && (
          <section className="w-full py-4 border-y bg-secondary/50">
                <div className="container flex items-center gap-4">
                    <div className="flex-shrink-0">
                        <Badge>Announcements</Badge>
                    </div>
                    <div className="flex-1 relative flex overflow-x-hidden">
                        <div className="py-2 animate-marquee-horizontal whitespace-nowrap">
                            {announcements.map((ann) => (
                                <p key={ann.id} className="text-sm font-medium mx-4 inline-block">
                                   <span className="font-semibold">{ann.title}:</span> {ann.message}
                                   <span className="text-primary mx-3">&#x25CF;</span>
                                </p>
                            ))}
                        </div>
                        <div className="absolute top-0 py-2 animate-marquee-horizontal-2 whitespace-nowrap">
                             {announcements.map((ann) => (
                                <p key={ann.id} className="text-sm font-medium mx-4 inline-block">
                                   <span className="font-semibold">{ann.title}:</span> {ann.message}
                                   <span className="text-primary mx-3">&#x25CF;</span>
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
          </section>
      )}

      <section className="w-full py-12 md:py-24 lg:py-32 animate-fade-in-up animation-delay-300">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline">{isClient ? t('keyFeatures') : 'Key Features'}</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                {isClient ? t('discoverSchoolTitle') : 'Discover Our School'}
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {isClient ? t('discoverSchoolText') : 'Explore our academic programs, vibrant student life, and the values that define our community.'}
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{isClient ? t('aboutUs') : 'About Us'}</CardTitle>
                <CardDescription>{isClient ? t('aboutUsCardDescription') : 'Learn about our history, mission, and the core values that guide our community.'}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/about">
                    {isClient ? t('exploreStory') : 'Explore our story'} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{isClient ? t('academics') : 'Academics'}</CardTitle>
                <CardDescription>{isClient ? t('academicsCardDescription') : 'Discover our diverse range of programs and meet our dedicated faculty.'}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/academics">
                    {isClient ? t('viewPrograms') : 'View programs'} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Calendar className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="font-headline">{isClient ? t('newsAndEvents') : 'News & Events'}</CardTitle>
                <CardDescription>{isClient ? t('newsAndEventsCardDescription') : 'Stay up-to-date with the latest happenings and announcements on campus.'}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="link" className="p-0 h-auto">
                  <Link href="/news">
                    {isClient ? t('seeWhatsNew') : 'See what\'s new'} <ArrowRight className="ml-2 h-4 w-4" />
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
