
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { mockTeacherClasses } from "@/lib/mock-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { User, BookOpen } from "lucide-react";

export default function MyClassesPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">My Classes</h1>
                <p className="mt-1 text-muted-foreground">
                    View your assigned classes and student rosters.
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
                                <User className="h-5 w-5" />
                                Student Roster
                            </CardTitle>
                            <CardDescription>A list of all students enrolled in this class.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Roll Number</TableHead>
                                        <TableHead>Student Name</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {teacherClass.students.map((student) => (
                                        <TableRow key={student.id}>
                                            <TableCell>{student.rollNumber}</TableCell>
                                            <TableCell className="font-medium">{student.name}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                           </Table>
                        </CardContent>
                     </Card>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
        </div>
    );
}
