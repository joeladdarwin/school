
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from 'react-i18next';

export default function FaqPage() {
  const { t } = useTranslation();
  const generalFaqs: { id: string; question: string; answer: string }[] = [];

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('faqTitle')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('faqPageDescription')}
        </p>
      </div>

      <section className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
            {generalFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">{t(faq.question)}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pb-4">
                        {t(faq.answer)}
                    </AccordionContent>
                </AccordionItem>
            ))}
             {generalFaqs.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No frequently asked questions have been added yet.</p>
                </div>
            )}
        </Accordion>
      </section>
    </div>
  );
}
