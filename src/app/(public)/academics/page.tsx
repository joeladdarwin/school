
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAcademicsContent } from "@/lib/actions";
import i18n from '@/i18n/config';
import type { Course, Faculty } from "@/lib/types";

export default async function AcademicsPage() {
  const courses = await getAcademicsContent();
  const currentLang = i18n.language;

  const getTranslatedCourse = (course: Course, field: keyof Course) => {
    const translatedField = `${field}_${currentLang}` as keyof Course;
    return course[translatedField] || course[field];
  };

  const getTranslatedFaculty = (faculty: Faculty, field: keyof Faculty) => {
    const translatedField = `${field}_${currentLang}` as keyof Faculty;
    return faculty[translatedField] || faculty[field];
  };

  return (
    <div className="container py-12 md:py-24 space-y-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{i18n.t('academics')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {i18n.t('academicsPageDescription')}
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {courses.map((course) => (
            <AccordionItem key={course.id} value={course.id}>
              <AccordionTrigger className="text-xl font-headline hover:no-underline">
                {getTranslatedCourse(course, 'title')}
              </AccordionTrigger>
              <AccordionContent>
                <div className="p-4 bg-background rounded-b-md">
                  <p className="text-base text-muted-foreground mb-6">{getTranslatedCourse(course, 'description')}</p>
                  
                  <h3 className="text-lg font-semibold mb-4 font-headline">{i18n.t('facultyTitle')}</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {course.faculty.map((person) => (
                      <Card key={person.name}>
                        <CardContent className="p-4 flex items-center gap-4">
                           <Avatar>
                              <AvatarImage src={person.avatar} alt={person.name} data-ai-hint={person.avatarHint} />
                              <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{getTranslatedFaculty(person, 'name')}</p>
                                <p className="text-sm text-muted-foreground">{getTranslatedFaculty(person, 'title')}</p>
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
