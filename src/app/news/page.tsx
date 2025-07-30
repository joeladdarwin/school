import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { events } from "@/lib/mock-data";
import { format } from "date-fns";

export default function NewsPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">News & Events</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Stay informed about the latest happenings, announcements, and upcoming events at CampusConnect.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader>
              <div className="relative aspect-video mb-4">
                <Image 
                  src={event.image} 
                  alt={event.title} 
                  data-ai-hint={event.imageHint}
                  fill
                  className="rounded-md object-cover" 
                />
              </div>
              <CardTitle className="font-headline">{event.title}</CardTitle>
              <CardDescription>{event.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Badge variant="outline">{format(new Date(event.date), 'MMMM d, yyyy')}</Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
