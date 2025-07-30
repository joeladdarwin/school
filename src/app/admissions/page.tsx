import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { admissionFaqs, admissionSteps, keyDates } from "@/lib/mock-data";
import { Download, ArrowRight, CalendarDays } from "lucide-react";

export default function AdmissionsPage() {
  return (
    <div className="container py-12 md:py-24 space-y-16 md:space-y-24">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Admissions</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Join the CampusConnect family. Discover our straightforward admissions process and start your journey with us.
        </p>
      </section>

      {/* Admissions Process Section */}
      <section>
        <h2 className="text-3xl font-bold font-headline text-center mb-12">Our Admissions Process</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {admissionSteps.map((step) => (
            <Card key={step.step} className="text-center border-t-4 border-primary pt-4 hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4 relative">
                  <step.icon className="h-8 w-8 text-primary" />
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm ring-4 ring-background">{step.step}</span>
                </div>
                <CardTitle className="font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Key Dates & Apply Now Section */}
      <section className="grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2">
            <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
                    <CalendarDays className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-2xl">Key Dates</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {keyDates.map((item) => (
                        <li key={item.event} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2 last:border-b-0">
                            <p className="font-semibold">{item.event}</p>
                            <p className="text-muted-foreground text-sm flex-shrink-0">{item.date}</p>
                        </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-3 bg-card border rounded-lg p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold font-headline mb-4">Ready to Apply?</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
                Take the next step in your educational journey. Our admissions team is ready to guide you through the process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90">
                    Apply Online <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline">
                    <Download className="mr-2 h-5 w-5" /> Download Brochure
                </Button>
            </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold font-headline">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">Find quick answers to common questions about admissions.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {admissionFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pb-4">
                        {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </section>

    </div>
  );
}
