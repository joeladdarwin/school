
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { mockTeacherClasses } from "@/lib/mock-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, CheckCircle2 } from "lucide-react";

export default function MyClassesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">My Classes</h1>
                <p className="mt-1 text-muted-foreground">
                    View your assigned classes and curriculum units.
                </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {mockTeacherClasses.map((teacherClass) => (
                <AccordionItem key={teacherClass.id} value={teacherClass.id} className="border rounded-lg bg-card">
                  <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                     <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                        <span>{teacherClass.name} - {teacherClass.subject}</span>
                        {teacherClass.totalUnits && (
                            <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                <BookOpen className="h-4 w-4" />
                                {teacherClass.totalUnits} Total Units
                            </span>
                        )}
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-6 pt-0">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <BookOpen className="h-5 w-5" />
                                Syllabus Units
                            </CardTitle>
                            <CardDescription>Based on the Tamil Nadu board syllabus.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <div className="space-y-3">
                                {teacherClass.units.map((unit, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                        <span className="font-medium">{unit}</span>
                                    </div>
                                ))}
                           </div>
                        </CardContent>
                     </Card>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
        </div>
    );
}
