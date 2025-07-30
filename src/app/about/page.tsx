import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, BookOpen } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">About CampusConnect</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Dedicated to fostering a vibrant learning community where students can achieve their full potential.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To provide a high-quality, comprehensive, and meaningful education for all students. We are committed to fostering a supportive and dynamic learning environment.
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Eye className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To empower students to acquire, demonstrate, articulate, and value knowledge and skills that will support them as life-long learners.
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">Our Values</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We value integrity, respect, collaboration, and excellence. These principles guide our actions and decisions every day.
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
                <h2 className="text-3xl font-bold font-headline mb-4">Our History</h2>
                <div className="space-y-4 text-muted-foreground">
                    <p>
                        Founded in 1985, CampusConnect started as a small community school with a passion for innovative education. Our founders envisioned a place where technology and tradition could blend to create a unique learning experience.
                    </p>
                    <p>
                        Over the decades, we have grown into a leading institution, known for our academic achievements, strong community involvement, and commitment to student success. We continually adapt to the changing educational landscape while holding firm to our founding principles.
                    </p>
                </div>
            </div>
             <div className="relative min-h-[200px] md:min-h-0">
                 <Image 
                    src="https://placehold.co/600x400.png" 
                    alt="School history"
                    data-ai-hint="library books"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </Card>

    </div>
  );
}
