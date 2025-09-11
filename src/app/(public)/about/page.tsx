'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, BookOpen } from "lucide-react";
import Image from "next/image";
import { getAboutUsContent } from "@/lib/actions";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import type { AboutUsContent } from '@/lib/types';
import { Skeleton } from "@/components/ui/skeleton";

function AboutPageContent({ content }: { content: AboutUsContent | null }) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  
  const getTranslated = (field: keyof Exclude<AboutUsContent, null>, fallback: string) => {
    if (!content) return fallback;
    const translatedField = `${field}_${currentLang}` as keyof AboutUsContent;
    return content[translatedField] || content[field] || fallback;
  };

  if (!content) {
    return (
       <div className="container py-12 md:py-24">
        <div className="text-center mb-12">
            <Skeleton className="h-12 w-1/2 mx-auto" />
            <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('aboutUs')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('aboutPageDescription')}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{t('missionTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('mission', '')}
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Eye className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{t('visionTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('vision', '')}
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{t('valuesTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('values', '')}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
                <h2 className="text-3xl font-bold font-headline mb-4">{t('historyTitle')}</h2>
                <div className="space-y-4 text-muted-foreground whitespace-pre-wrap">
                  {getTranslated('history', '')}
                </div>
            </div>
             <div className="relative min-h-[200px] md:min-h-0">
                 <Image 
                    src={content.historyImage} 
                    alt="School history"
                    data-ai-hint="library books"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </Card>

    </div>
  );
}


export default function AboutPage() {
    const [content, setContent] = useState<AboutUsContent | null>(null);

    useEffect(() => {
        getAboutUsContent().then(setContent);
    }, []);

    return <AboutPageContent content={content} />;
}
