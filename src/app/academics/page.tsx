import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { courses } from "@/lib/mock-data";

export default function AcademicsPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Academics</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore our diverse academic programs, designed to challenge students and foster a love of learning.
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
                  
                  <h3 className="text-lg font-semibold mb-4 font-headline">Faculty</h3>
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
    </div>
  );
}
