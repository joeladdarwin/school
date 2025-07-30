
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAcademicsContent } from "@/lib/actions";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import type { Course } from "@/lib/types";
import { academicsFaqs } from "@/lib/mock-data";

export default function AcademicsPage() {
  const { t } = useTranslation();
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    getAcademicsContent().then(setCourses);
  }, []);

  return (
    <div className="container py-12 md:py-24 space-y-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('academics')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('academicsPageDescription')}
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {courses.map((course) => (
            <AccordionItem key={course.id} value={course.id}>
              <AccordionTrigger className="text-xl font-headline hover:no-underline">
                {course.title}
              </AccordionTrigger>
              <AccordionContent>
                <div className="p-4 bg-background rounded-b-md">
                  <p className="text-base text-muted-foreground mb-6">{course.description}</p>
                  
                  <h3 className="text-lg font-semibold mb-4 font-headline">{t('facultyTitle')}</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {course.faculty.map((person) => (
                      <Card key={person.name}>
                        <CardContent className="p-4 flex items-center gap-4">
                           <Avatar>
                              <AvatarImage src={person.avatar} alt={person.name} data-ai-hint={person.avatarHint} />
                              <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{person.name}</p>
                                <p className="text-sm text-muted-foreground">{person.title}</p>
                            </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

       {/* FAQs Section */}
      <section className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-headline">{t('faqTitle')}</h2>
            <p className="mt-2 text-muted-foreground">{t('faqDescriptionAcademics')}</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {academicsFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">{t(faq.question)}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pb-4">
                        {t(faq.answer)}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </section>
    </div>
  );
}
