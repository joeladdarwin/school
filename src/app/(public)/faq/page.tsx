
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { getFaqs } from '@/lib/actions';
import type { FaqItem } from '@/lib/types';
import { Skeleton } from "@/components/ui/skeleton";

function FaqSkeleton() {
    return (
        <div className="max-w-4xl mx-auto space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
        </div>
    )
}

export default function FaqPage() {
  const { t, i18n } = useTranslation();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFaqs().then(data => {
        setFaqs(data);
        setLoading(false);
    })
  }, []);
  
  const getTranslated = (faq: FaqItem, field: 'question' | 'answer') => {
      const lang = i18n.language;
      const translatedField = `${field}_${lang}` as keyof FaqItem;
      return (faq[translatedField] as string) || faq[field];
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('faqTitle')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('faqPageDescription')}
        </p>
      </div>

      <section className="max-w-4xl mx-auto">
        {loading ? <FaqSkeleton /> : (
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                        <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">{getTranslated(faq, 'question')}</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pb-4 whitespace-pre-wrap">
                            {getTranslated(faq, 'answer')}
                        </AccordionContent>
                    </AccordionItem>
                ))}
                {faqs.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>No frequently asked questions have been added yet.</p>
                    </div>
                )}
            </Accordion>
        )}
      </section>
    </div>
  );
}
