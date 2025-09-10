"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

const generalFaqs: { id: string; question: string; answer: string }[] = [
    {id: "faq-gen-1", question: "admissionsFaq1Question", answer: "admissionsFaq1Answer"},
    {id: "faq-gen-2", question: "admissionsFaq2Question", answer: "admissionsFaq2Answer"},
    {id: "faq-gen-3", question: "admissionsFaq3Question", answer: "admissionsFaq3Answer"},
    {id: "faq-gen-4", question: "admissionsFaq4Question", answer: "admissionsFaq4Answer"},
    {id: "faq-acad-1", question: "academicsFaq1Question", answer: "academicsFaq1Answer"},
    {id: "faq-acad-2", question: "academicsFaq2Question", answer: "academicsFaq2Answer"},
    {id: "faq-acad-3", question: "academicsFaq3Question", answer: "academicsFaq3Answer"},
    {id: "faq-acad-4", question: "academicsFaq4Question", answer: "academicsFaq4Answer"},
];

export default function FaqPage() {
  const { t } = useTranslation();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isClient) {
      return null;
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
