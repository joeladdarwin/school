"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { courses } from "@/lib/mock-data";
import { useTranslation } from 'react-i18next';

export default function AcademicsPage() {
  const { t } = useTranslation();

  return (
    <div className="container py-12 md:py-24">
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
                {course.title} {/* Course titles are not translated in this example */}
              </AccordionTrigger>
              <AccordionContent>
                <div className="p-4 bg-background rounded-b-md">
                  <p className="text-base text-muted-foreground mb-6">{course.description} {/* Course descriptions are not translated in this example */}</p>
                  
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
                                <p className="font-semibold">{person.name} {/* Faculty names are not translated in this example */}</p>
                                <p className="text-sm text-muted-foreground">{person.title} {/* Faculty titles are not translated in this example */}</p>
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
    </div>
  );
}
